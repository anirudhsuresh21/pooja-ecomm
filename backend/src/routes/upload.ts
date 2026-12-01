import { Router, Request, Response } from 'express';
import { getImageKit, getImageKitAuthParams } from '../config/imagekit';

const router = Router();

/**
 * GET /api/upload/imagekit-auth
 * Returns signature, token, and expire for client-side ImageKit direct uploads
 */
router.get('/imagekit-auth', (_req: Request, res: Response) => {
  try {
    const authParams = getImageKitAuthParams();
    return res.json(authParams);
  } catch (err: any) {
    return res.status(500).json({ error: 'Failed to generate ImageKit authentication parameters.' });
  }
});

/**
 * POST /api/upload/image
 * Server-side image upload to ImageKit
 */
router.post('/image', async (req: Request, res: Response) => {
  const { fileBase64, fileName, folder } = req.body;

  if (!fileBase64 || !fileName) {
    return res.status(400).json({ error: 'fileBase64 and fileName are required for image upload.' });
  }

  try {
    const uploadResponse = await getImageKit().upload({
      file: fileBase64,
      fileName,
      folder: folder || '/pooja-bhandar/products',
    });

    return res.json({
      url: uploadResponse.url,
      fileId: uploadResponse.fileId,
      thumbnailUrl: uploadResponse.thumbnailUrl,
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'ImageKit upload failed.' });
  }
});

export default router;
