import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';
import { Order } from '../models/Order';
import { Product } from '../models/Product';
import { Kit } from '../models/Kit';
import { Flower } from '../models/Flower';
import { Pandit } from '../models/Pandit';
import { Coupon } from '../models/Coupon';
import { User } from '../models/User';
import { StoreSettings } from '../models/StoreSettings';
import { extractUpiDetailsFromScreenshot } from '../utils/upiOcr';

const router = Router();

/**
 * GET /api/checkout/upi-config
 * Returns merchant UPI ID & receiver name for dynamic UPI QR generation.
 */
router.get('/upi-config', async (_req: Request, res: Response) => {
  try {
    let settings: any = await StoreSettings.findOne({ key: 'default' }).lean();
    if (!settings) {
      const created = await StoreSettings.create({ key: 'default' });
      settings = created.toObject();
    }
    return res.json({
      success: true,
      merchantUpiId: settings?.merchantUpiId || 'poojabhandar@okaxis',
      merchantUpiName: settings?.merchantUpiName || settings?.storeName || 'Pooja Bhandar',
      storeName: settings?.storeName || 'Pooja Bhandar',
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to load UPI configuration.' });
  }
});

/**
 * POST /api/checkout/scan-upi-screenshot
 * Runs Tesseract OCR on an uploaded UPI payment screenshot to pre-fill amount, UTR, and receiver.
 */
router.post('/scan-upi-screenshot', async (req: Request, res: Response) => {
  const { screenshotUrl } = req.body || {};
  if (!screenshotUrl) {
    return res.status(400).json({ error: 'screenshotUrl is required.' });
  }
  const extracted = await extractUpiDetailsFromScreenshot(String(screenshotUrl).trim());
  return res.json({ success: extracted.success, extracted });
});

/**
 * Authoritative Kit Pricing & Inventory Resolver
 */
async function resolveAuthoritativeKitItem(item: any, checkStock = false) {
  const details = item.kitDetails || {};
  const kitSlugOrId = details.kitSlug || details.kitId || item.kitSlug;
  const kitDoc: any = kitSlugOrId
    ? await Kit.findOne({
        $or: [
          { slug: kitSlugOrId },
          ...(mongoose.isValidObjectId(kitSlugOrId) ? [{ _id: kitSlugOrId }] : []),
        ],
        isActive: true,
      })
        .populate('components.product')
        .lean()
    : null;

  const selectedComponents = Array.isArray(details.components) ? details.components : [];
  const selectedExtraSamagri = Array.isArray(details.extraSamagri) ? details.extraSamagri : [];
  const selectedFlowers = Array.isArray(details.selectedFlowers) ? details.selectedFlowers : [];

  let componentsSubtotal = 0;
  const includedProductKeys = new Set<string>();
  const stockUpdates: Array<{ model: 'product' | 'flower'; doc: any; qty: number }> = [];

  for (const comp of selectedComponents) {
    const qty = Math.max(1, parseInt(comp.qty || 1, 10));
    const compKey = String(comp.productId || '');
    if (compKey) includedProductKeys.add(compKey.toLowerCase());
    if (comp.name) includedProductKeys.add(String(comp.name).trim().toLowerCase());

    let unitPrice = Number(comp.price || 0);
    if (kitDoc) {
      const dbComp = (kitDoc.components || []).find(
        (c: any) => String(c.productId) === compKey || String(c.product?._id) === compKey
      );
      if (dbComp) {
        unitPrice = Number(dbComp.price ?? dbComp.product?.discountedPrice ?? dbComp.product?.price ?? unitPrice);
      }
    }
    if (compKey) {
      const prodDoc = await Product.findOne({
        $or: [
          { slug: compKey },
          { id: compKey },
          ...(mongoose.isValidObjectId(compKey) ? [{ _id: compKey }] : []),
        ],
      });
      if (prodDoc) {
        unitPrice = Number(prodDoc.discountedPrice ?? prodDoc.price ?? unitPrice);
        if (checkStock && prodDoc.stock > 0 && prodDoc.stock < qty) {
          throw new Error(`Insufficient stock for "${prodDoc.name}". Only ${prodDoc.stock} left.`);
        }
        if (checkStock) stockUpdates.push({ model: 'product', doc: prodDoc, qty });
      }
    }
    componentsSubtotal += unitPrice * qty;
  }

  let extraSamagriSubtotal = 0;
  for (const extra of selectedExtraSamagri) {
    const qty = Math.max(1, parseInt(extra.qty || 1, 10));
    const key = String(extra.productId || '');
    let unitPrice = Number(extra.price || 0);
    if (key) {
      const prodDoc = await Product.findOne({
        $or: [
          { slug: key },
          { id: key },
          ...(mongoose.isValidObjectId(key) ? [{ _id: key }] : []),
        ],
      });
      if (prodDoc) {
        unitPrice = Number(prodDoc.discountedPrice ?? prodDoc.price ?? unitPrice);
        if (checkStock && prodDoc.availability === 'out_of_stock') {
          throw new Error(`"${prodDoc.name}" is currently out of stock.`);
        }
        if (checkStock && prodDoc.stock < qty) {
          throw new Error(`Insufficient stock for "${prodDoc.name}". Only ${prodDoc.stock} available.`);
        }
        if (checkStock) stockUpdates.push({ model: 'product', doc: prodDoc, qty });
      }
    }
    extraSamagriSubtotal += unitPrice * qty;
  }

  let flowersSubtotal = 0;
  for (const fl of selectedFlowers) {
    const qty = Math.max(1, parseInt(fl.qty || 1, 10));
    const key = String(fl.flowerId || fl.slug || '');
    const flNameLow = String(fl.name || '').trim().toLowerCase();
    // Prevent accidental duplicate charge if already included as a kit component
    if ((key && includedProductKeys.has(key.toLowerCase())) || (flNameLow && includedProductKeys.has(flNameLow))) {
      continue;
    }

    let unitPrice = Number(fl.price || 0);
    if (key) {
      const flowerDoc = await Flower.findOne({
        $or: [
          { id: key },
          { slug: key },
          ...(mongoose.isValidObjectId(key) ? [{ _id: key }] : []),
        ],
      });
      if (flowerDoc) {
        unitPrice = Number(flowerDoc.discountedPrice ?? flowerDoc.price ?? unitPrice);
        if (checkStock && flowerDoc.availability === 'out_of_stock') {
          throw new Error(`"${flowerDoc.name}" is currently out of stock.`);
        }
        if (checkStock && flowerDoc.stock < qty) {
          throw new Error(`Insufficient stock for "${flowerDoc.name}". Only ${flowerDoc.stock} available.`);
        }
        if (checkStock) stockUpdates.push({ model: 'flower', doc: flowerDoc, qty });
      }
    }
    flowersSubtotal += unitPrice * qty;
  }

  let panditCharge = 0;
  const panditPref = details.panditPreference || (details.withPandit ? 'assign' : 'none');
  if (panditPref === 'preferred' && details.selectedPandit?.id) {
    const pKey = String(details.selectedPandit.id);
    const panditDoc: any = await Pandit.findOne({
      $or: [{ id: pKey }, ...(mongoose.isValidObjectId(pKey) ? [{ _id: pKey }] : [])],
      isActive: true,
    }).lean();
    if (!panditDoc) {
      throw new Error('Selected Pandit is no longer available.');
    }
    if (checkStock && details.poojaDate && details.poojaTime) {
      const conflict = await Order.findOne({
        $or: [
          { 'items.productId': panditDoc.id },
          { 'items.details.selectedPandit.id': panditDoc.id },
        ],
        'deliveryPreferences.preferredDate': details.poojaDate,
        'deliveryPreferences.preferredTimeSlot': details.poojaTime,
        status: { $in: ['Pending', 'Confirmed'] },
      }).lean();
      if (conflict) {
        throw new Error(`${panditDoc.name} is already booked for ${details.poojaDate} at ${details.poojaTime}. Please choose another Pandit or time.`);
      }
    }
    panditCharge = Number(panditDoc.priceWithoutSamagri || 2100);
  } else if (panditPref === 'assign') {
    panditCharge = 2100;
  }

  const hasStructuredItems =
    selectedComponents.length > 0 ||
    selectedExtraSamagri.length > 0 ||
    selectedFlowers.length > 0 ||
    panditCharge > 0;

  const authoritativePrice = hasStructuredItems
    ? componentsSubtotal + extraSamagriSubtotal + flowersSubtotal + panditCharge
    : Number(item.price || 1499);

  return {
    authoritativePrice,
    stockUpdates,
  };
}

/**
 * POST /api/checkout/calculate
 * Authoritative Backend Price Calculation.
 */
router.post('/calculate', async (req: Request, res: Response) => {
  const { items, discountCode } = req.body;

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Cannot calculate totals for empty items.' });
  }

  let subtotal = 0;
  let hasCeremony = false;
  let hasSubscription = false;

  try {
    for (const item of items) {
      const qty = Math.max(1, parseInt(item.quantity || item.qty || 1, 10));

      if (item.type === 'pandit') {
        hasCeremony = true;
        subtotal += (item.price || 2100) * qty;
      } else if (item.type === 'subscription') {
        hasSubscription = true;
        subtotal += (item.price || 936) * qty;
      } else if (item.type === 'kit') {
        if (item.kitDetails?.panditPreference && item.kitDetails.panditPreference !== 'none') {
          hasCeremony = true;
        }
        const resolved = await resolveAuthoritativeKitItem(item, false);
        subtotal += resolved.authoritativePrice * qty;
      } else {
        const unitPrice = item.price || 199;
        subtotal += unitPrice * qty;
      }
    }
  } catch (err: any) {
    return res.status(400).json({ error: err.message || 'Invalid kit configuration.' });
  }

  const deliveryCharge = hasSubscription || subtotal >= 499 ? 0 : 49;

  // Coupon lookup in DB
  let discount = 0;
  if (discountCode) {
    const coupon = await Coupon.findOne({
      code: discountCode.trim().toUpperCase(),
      isActive: true,
      validTill: { $gte: new Date() },
    });

    if (coupon && subtotal >= coupon.minOrderValue) {
      if (coupon.discountType === 'flat') {
        discount = coupon.discountValue;
      } else if (coupon.discountType === 'percentage') {
        discount = Math.round((subtotal * coupon.discountValue) / 100);
        if (coupon.maxDiscount && discount > coupon.maxDiscount) {
          discount = coupon.maxDiscount;
        }
      }
    }
  }

  const taxes = 0; // Included in MRP
  const finalTotal = Math.max(0, subtotal - discount + deliveryCharge);

  return res.json({
    subtotal,
    discount,
    deliveryCharge,
    taxes,
    finalTotal,
    hasCeremony,
    hasSubscription,
  });
});

/**
 * POST /api/checkout/orders
 * Saves authoritative order to MongoDB and updates stock
 */
router.post('/orders', async (req: Request, res: Response) => {
  const { customer, shippingAddress, deliveryPreferences, items, paymentMethod, discountCode, paymentProof, bookingSessionId } = req.body;

  if (!customer?.phone || !shippingAddress?.line1) {
    return res.status(400).json({ error: 'Customer phone and shipping address are required.' });
  }

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Order must contain at least one item.' });
  }

  try {
    // 0. Prevent duplicate booking submissions for dedicated booking sessions
    if (bookingSessionId) {
      const existingBooking = await Order.findOne({
        'items.details.bookingSessionId': String(bookingSessionId),
      }).lean();
      if (existingBooking) {
        return res.status(200).json({
          success: true,
          duplicatePrevented: true,
          order: existingBooking,
        });
      }
    }

    // 1. Calculate authoritative pricing & validate inventory
    let subtotal = 0;
    const kitStockUpdates: Array<{ model: 'product' | 'flower'; doc: any; qty: number }> = [];
    const normalizedItems: any[] = [];

    for (const item of items) {
      const qty = Math.max(1, parseInt(item.quantity || item.qty || 1, 10));

      if (item.type === 'kit') {
        const resolved = await resolveAuthoritativeKitItem(item, true);
        kitStockUpdates.push(...resolved.stockUpdates);
        subtotal += resolved.authoritativePrice * qty;
        normalizedItems.push({
          ...item,
          price: resolved.authoritativePrice,
          qty,
        });
        continue;
      }

      subtotal += (item.price || 99) * qty;
      normalizedItems.push({ ...item, qty });

      // Real-time inventory check and decrement
      const productSlugOrId = item.id || item.productId;
      if (productSlugOrId && item.type !== 'pandit' && item.type !== 'subscription') {
        const product = await Product.findOne({
          $or: [{ slug: productSlugOrId }, { _id: mongoose.isValidObjectId(productSlugOrId) ? productSlugOrId : null }],
        });

        if (product) {
          if (product.stock > 0 && product.stock < qty) {
            return res.status(400).json({
              error: `Insufficient stock for "${product.name}". Only ${product.stock} left in stock.`,
            });
          }
          product.stock = Math.max(0, product.stock - qty);
          if (product.stock === 0) {
            product.availability = 'out_of_stock';
          }
          await product.save();
        }
      }
    }

    // Decrement authoritative stock for kit extra Samagri & selected flowers
    for (const upd of kitStockUpdates) {
      upd.doc.stock = Math.max(0, upd.doc.stock - upd.qty);
      if (upd.doc.stock === 0) {
        upd.doc.availability = 'out_of_stock';
      }
      await upd.doc.save();
    }

    // Coupon discount with expiration & maxDiscount cap
    let discount = 0;
    if (discountCode) {
      const coupon = await Coupon.findOne({
        code: discountCode.trim().toUpperCase(),
        isActive: true,
        validTill: { $gte: new Date() },
      });
      if (coupon && subtotal >= coupon.minOrderValue) {
        discount = coupon.discountType === 'flat' ? coupon.discountValue : Math.round((subtotal * coupon.discountValue) / 100);
        if (coupon.maxDiscount && discount > coupon.maxDiscount) {
          discount = coupon.maxDiscount;
        }
        coupon.usageCount = (coupon.usageCount || 0) + 1;
        await coupon.save();
      }
    }

    // Link User ObjectId if registered
    const rawPhone = String(customer.phone).trim();
    const cleanedPhone = rawPhone.replace(/\D/g, '').slice(-10);
    const formattedPhone = cleanedPhone.length === 10 ? `+91${cleanedPhone}` : rawPhone;
    const userDoc = await User.findOne({
      $or: [{ phone: formattedPhone }, { phone: rawPhone }],
    }).select('_id').lean();

    const deliveryCharge = subtotal >= 499 ? 0 : 49;
    const finalTotal = Math.max(0, subtotal - discount + deliveryCharge);
    const orderNumber = `PB-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

    // Internal Pre-Verification of UPI Proof (Amount, Receiver UPI Name/ID, Unique UTR)
    const settings = await StoreSettings.findOne({ key: 'default' }).lean();
    const expectedUpiName = (settings?.merchantUpiName || settings?.storeName || 'Pooja Bhandar').trim().toLowerCase();
    const expectedUpiId = (settings?.merchantUpiId || 'poojabhandar@okaxis').trim().toLowerCase();

    const utrRaw = String(paymentProof?.utrNumber || '').trim().toUpperCase();
    const paidAmt = paymentProof?.paidAmount !== undefined && paymentProof?.paidAmount !== ''
      ? Number(paymentProof.paidAmount)
      : undefined;
    const recName = String(paymentProof?.receiverUpiName || '').trim();
    const recId = String(paymentProof?.receiverUpiId || '').trim();
    const screenshotUrl = String(paymentProof?.screenshotUrl || '').trim();

    let paymentVerification: any = {
      preCheckStatus: 'unverified',
      preCheckNotes: 'No UPI proof submitted yet; awaiting manual verification.',
      amountMatched: false,
      receiverMatched: false,
      utrUnique: true,
      checkedAt: new Date(),
    };

    if (utrRaw || paidAmt !== undefined || recName || recId || screenshotUrl) {
      let ocrExtracted: any = undefined;
      if (screenshotUrl) {
        const ocr = await extractUpiDetailsFromScreenshot(screenshotUrl);
        if (ocr.success) {
          ocrExtracted = {
            amount: ocr.amount,
            receiverName: ocr.receiverName,
            receiverUpiId: ocr.receiverUpiId,
            utrNumber: ocr.utrNumber,
            paymentSuccess: ocr.paymentSuccess,
          };
        }
      }

      const effectivePaidAmt = paidAmt ?? ocrExtracted?.amount;
      const effectiveRecName = recName || ocrExtracted?.receiverName || '';
      const effectiveRecId = recId || ocrExtracted?.receiverUpiId || '';
      const effectiveUtr = utrRaw || ocrExtracted?.utrNumber || '';

      const amountMatched =
        effectivePaidAmt !== undefined &&
        Math.abs(effectivePaidAmt - finalTotal) < 0.01 &&
        (ocrExtracted?.amount === undefined || Math.abs(ocrExtracted.amount - finalTotal) < 0.01);

      const normRecName = effectiveRecName.toLowerCase().replace(/\s+/g, ' ');
      const normRecId = effectiveRecId.toLowerCase().replace(/\s+/g, '');
      const receiverMatched =
        (normRecName.length >= 3 && (normRecName.includes(expectedUpiName) || expectedUpiName.includes(normRecName))) ||
        (normRecId.length >= 3 && normRecId === expectedUpiId);

      let utrUnique = true;
      const utrValidFormat = /^[A-Z0-9]{8,24}$/.test(effectiveUtr);
      if (effectiveUtr) {
        const dup = await Order.findOne({ 'paymentVerification.utrNumber': effectiveUtr }).select('orderNumber').lean();
        if (dup) utrUnique = false;
      }

      const notes: string[] = [];
      notes.push(amountMatched ? `Amount ₹${finalTotal} matched` : `Amount mismatch (paid ${effectivePaidAmt ?? 'N/A'} vs ₹${finalTotal})`);
      notes.push(receiverMatched ? 'Receiver UPI matched' : `Receiver mismatch (got "${effectiveRecName || effectiveRecId || 'N/A'}", expected "${settings?.merchantUpiName || 'Pooja Bhandar'}")`);
      if (!effectiveUtr) notes.push('Missing UTR');
      else if (!utrValidFormat) notes.push('Invalid UTR format');
      else if (!utrUnique) notes.push(`Duplicate UTR (${effectiveUtr} already used)`);
      else notes.push(`Unique UTR ${effectiveUtr}`);
      if (ocrExtracted) {
        notes.push(
          `OCR: ${ocrExtracted.amount ? `₹${ocrExtracted.amount}` : 'amt N/A'}${ocrExtracted.paymentSuccess ? ' (Success)' : ''}`
        );
      }

      const allPassed = amountMatched && receiverMatched && utrUnique && utrValidFormat;

      paymentVerification = {
        utrNumber: effectiveUtr || undefined,
        paidAmount: effectivePaidAmt,
        receiverUpiName: effectiveRecName || undefined,
        receiverUpiId: effectiveRecId || undefined,
        screenshotUrl: screenshotUrl || undefined,
        preCheckStatus: allPassed ? 'auto_matched' : 'mismatch',
        preCheckNotes: notes.join(' • '),
        amountMatched,
        receiverMatched,
        utrUnique: utrUnique && utrValidFormat,
        ocrExtracted,
        checkedAt: new Date(),
      };
    }

    const isCod = String(paymentMethod || '').toLowerCase().includes('cod');

    const order = await Order.create({
      orderNumber,
      user: userDoc?._id,
      customer,
      shippingAddress,
      deliveryPreferences,
      items: normalizedItems.map((i: any) => ({
        productId: i.id || i.productId,
        name: i.name,
        price: Number(i.price || 0),
        qty: Number(i.qty || i.quantity || 1),
        type: i.type || 'product',
        variant: i.variant,
        details: {
          ...(i.kitDetails || i.subscriptionDetails || i.panditDetails || i.clothesDetails || i.details || {}),
          ...(bookingSessionId ? { bookingSessionId } : {}),
        },
      })),
      pricing: {
        subtotal,
        discount,
        deliveryCharge,
        taxes: 0,
        finalTotal,
      },
      status: 'Confirmed',
      paymentStatus: isCod ? 'CashOnDelivery' : 'Pending',
      paymentMethod: paymentMethod || 'UPI QR',
      paymentVerification,
    });

    return res.status(201).json({
      success: true,
      message: 'Sacred order consecrated and recorded.',
      order,
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to place order.' });
  }
});

/**
 * GET /api/checkout/orders
 * List orders (for Admin or phone query)
 */
router.get('/orders', async (req: Request, res: Response) => {
  try {
    const phone = req.query.phone as string;
    const filter = phone ? { 'customer.phone': phone } : {};
    const orders = await Order.find(filter).sort({ createdAt: -1 }).limit(100);
    return res.json({ success: true, orders });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch orders.' });
  }
});

/**
 * GET /api/checkout/orders/user/:phone
 * Fetch orders for a specific user phone
 */
router.get('/orders/user/:phone', async (req: Request, res: Response) => {
  try {
    const rawPhone = req.params.phone.trim();
    const phoneFilter = rawPhone.startsWith('+91') ? rawPhone : `+91${rawPhone.replace(/^0+/, '')}`;

    const orders = await Order.find({
      $or: [{ 'customer.phone': phoneFilter }, { 'customer.phone': rawPhone }],
    })
      .sort({ createdAt: -1 })
      .lean();

    return res.json({ success: true, orders });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to fetch user orders.' });
  }
});

/**
 * GET /api/checkout/orders/track/:orderNumber
 * Live Order Tracking Stepper Status
 */
router.get('/orders/track/:orderNumber', async (req: Request, res: Response) => {
  try {
    const order = await Order.findOne({
      $or: [{ orderNumber: req.params.orderNumber }, { _id: req.params.orderNumber }],
    }).lean();

    if (!order) {
      return res.status(404).json({ error: 'Order not found.' });
    }

    const isDelivered = ['Completed', 'Delivered'].includes(order.status);
    const isDispatchedOrBeyond = ['Dispatched', 'Completed', 'Delivered'].includes(order.status);
    const isConfirmedOrBeyond = ['Confirmed', 'Dispatched', 'Completed', 'Delivered'].includes(order.status);

    const milestones = [
      {
        step: 1,
        title: 'Order Placed',
        description: 'Sacred order consecrated and recorded',
        completed: true,
        current: order.status === 'Pending',
        timestamp: order.createdAt,
      },
      {
        step: 2,
        title: 'Confirmed & Muhurat Checked',
        description: 'Samagri inventory verified and allocated',
        completed: isConfirmedOrBeyond,
        current: order.status === 'Confirmed',
      },
      {
        step: 3,
        title: 'Consecrated & Packed',
        description: 'Packaged in auspicious aroma-sealed boxes',
        completed: isDispatchedOrBeyond,
        current: false,
      },
      {
        step: 4,
        title: 'Dispatched / In Transit',
        description: 'Courier partner en route with doorstep delivery',
        completed: isDispatchedOrBeyond,
        current: order.status === 'Dispatched',
      },
      {
        step: 5,
        title: 'Delivered / Ritual Completed',
        description: 'Sacred delivery accomplished at your altar',
        completed: isDelivered,
        current: isDelivered,
      },
    ];

    return res.json({
      success: true,
      order,
      milestones,
      isCancelled: order.status === 'Cancelled',
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to track order.' });
  }
});

/**
 * PATCH /api/checkout/orders/:orderNumber/cancel
 * Customer cancels unfulfilled order
 */
router.patch('/orders/:orderNumber/cancel', async (req: Request, res: Response) => {
  try {
    const order = await Order.findOne({
      $or: [{ orderNumber: req.params.orderNumber }, { _id: req.params.orderNumber }],
    });

    if (!order) {
      return res.status(404).json({ error: 'Order not found.' });
    }

    if (['Dispatched', 'Completed', 'Delivered'].includes(order.status)) {
      return res.status(400).json({
        error: 'Order is already dispatched or delivered and cannot be cancelled automatically.',
      });
    }

    order.status = 'Cancelled';
    await order.save();

    // Restock products
    for (const item of order.items) {
      if (item.productId && item.type === 'product') {
        await Product.findOneAndUpdate(
          { slug: item.productId },
          { $inc: { stock: item.qty }, availability: 'in_stock' }
        );
      }
    }

    return res.json({
      success: true,
      message: 'Order cancelled successfully. Simulated refund initiated.',
      order,
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to cancel order.' });
  }
});

/**
 * PATCH /api/checkout/orders/:orderNumber/status
 * Admin updates order status
 */
router.patch('/orders/:orderNumber/status', async (req: Request, res: Response) => {
  const { status, trackingNumber, courierPartner, adminNotes } = req.body;

  const validStatuses = ['Pending', 'Confirmed', 'Packed', 'Dispatched', 'Delivered', 'Completed', 'Cancelled'];
  if (status && !validStatuses.includes(status)) {
    return res.status(400).json({ error: `Invalid order status. Must be one of: ${validStatuses.join(', ')}` });
  }

  try {
    const updatePayload: any = {};
    if (status) updatePayload.status = status;
    if (trackingNumber !== undefined) updatePayload.trackingNumber = trackingNumber;
    if (courierPartner !== undefined) updatePayload.courierPartner = courierPartner;
    if (adminNotes !== undefined) updatePayload.adminNotes = adminNotes;

    const order = await Order.findOneAndUpdate(
      { $or: [{ orderNumber: req.params.orderNumber }, { _id: req.params.orderNumber }] },
      updatePayload,
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ error: 'Order not found.' });
    }

    return res.json({ success: true, order });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to update order status.' });
  }
});

export default router;
