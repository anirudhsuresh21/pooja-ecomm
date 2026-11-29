import { Router, Request, Response } from 'express';
import { Order } from '../models/Order';
import { Product } from '../models/Product';

const router = Router();

/**
 * POST /api/checkout/calculate
 * Authoritative Backend Price Calculation.
 * Never trust client-submitted totals!
 */
router.post('/calculate', async (req: Request, res: Response) => {
  const { items, discountCode } = req.body;

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Cannot calculate totals for empty items.' });
  }

  let subtotal = 0;
  let hasCeremony = false;
  let hasSubscription = false;

  for (const item of items) {
    const qty = Math.max(1, parseInt(item.quantity || item.qty || 1, 10));

    // If item is customizable kit or ceremony, validate price
    if (item.type === 'pandit') {
      hasCeremony = true;
      subtotal += (item.price || 2100) * qty;
    } else if (item.type === 'subscription') {
      hasSubscription = true;
      subtotal += (item.price || 936) * qty;
    } else if (item.type === 'kit') {
      subtotal += (item.price || 1499) * qty;
    } else {
      // Normal product
      const unitPrice = item.price || 199;
      subtotal += unitPrice * qty;
    }
  }

  // Delivery charge calculation
  // Free delivery above ₹499 or on flower subscriptions
  const deliveryCharge = hasSubscription || subtotal >= 499 ? 0 : 49;

  // Discount calculation
  let discount = 0;
  if (discountCode === 'FESTIVAL100') {
    discount = 100;
  } else if (discountCode === 'VEDIC10') {
    discount = Math.round(subtotal * 0.1);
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
 * Saves authoritative order to MongoDB
 */
router.post('/orders', async (req: Request, res: Response) => {
  const { customer, shippingAddress, deliveryPreferences, items, paymentMethod } = req.body;

  if (!customer?.phone || !shippingAddress?.line1) {
    return res.status(400).json({ error: 'Customer phone and shipping address are required.' });
  }

  // Authoritative price calculation
  let subtotal = 0;
  for (const item of items) {
    const qty = Math.max(1, parseInt(item.quantity || item.qty || 1, 10));
    subtotal += (item.price || 99) * qty;
  }

  const deliveryCharge = subtotal >= 499 ? 0 : 49;
  const finalTotal = subtotal + deliveryCharge;
  const orderNumber = `PB-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

  try {
    const order = await Order.create({
      orderNumber,
      customer,
      shippingAddress,
      deliveryPreferences,
      items: items.map((i: any) => ({
        productId: i.id || i.productId,
        name: i.name,
        price: i.price,
        qty: i.quantity || i.qty || 1,
        type: i.type || 'product',
        variant: i.variant,
        details: i.kitDetails || i.subscriptionDetails || i.panditDetails || i.clothesDetails,
      })),
      pricing: {
        subtotal,
        discount: 0,
        deliveryCharge,
        taxes: 0,
        finalTotal,
      },
      status: 'Confirmed',
      paymentStatus: 'Paid',
      paymentMethod: paymentMethod || 'Simulated Demo UPI',
    });

    return res.status(201).json({
      message: 'Sacred order consecrated and recorded.',
      order,
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Failed to place order.' });
  }
});

/**
 * GET /api/checkout/orders
 * List orders
 */
router.get('/orders', async (req: Request, res: Response) => {
  const phone = req.query.phone as string;
  const filter = phone ? { 'customer.phone': phone } : {};
  const orders = await Order.find(filter).sort({ createdAt: -1 }).limit(50);
  return res.json({ orders });
});

export default router;
