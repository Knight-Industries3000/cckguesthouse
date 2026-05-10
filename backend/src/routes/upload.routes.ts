import { Router, Request, Response, NextFunction } from 'express';
import multer from 'multer';
import { cloudinary } from '../config/cloudinary';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';
import { sendSuccess } from '../utils/response';
import { BadRequestError } from '../utils/errors';
import { logger } from '../config/logger';

const router = Router();

// Memory storage — files uploaded to Cloudinary directly
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
  fileFilter: (_req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.mimetype)) {
      return cb(new Error('Only JPG, PNG, and WebP images are allowed.'));
    }
    cb(null, true);
  },
});

const uploadToCloudinary = (
  buffer: Buffer,
  folder: string
): Promise<{ url: string; publicId: string }> => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        transformation: [
          { quality: 'auto', fetch_format: 'auto' },
          { width: 1920, crop: 'limit' },
        ],
      },
      (error, result) => {
        if (error || !result) return reject(error ?? new Error('Upload failed'));
        resolve({ url: result.secure_url, publicId: result.public_id });
      }
    );
    stream.end(buffer);
  });
};

router.post(
  '/room-image',
  authenticate,
  requireAdmin,
  upload.single('image'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.file) throw BadRequestError('No image file provided');
      const result = await uploadToCloudinary(req.file.buffer, 'cck/rooms');
      logger.info(`Image uploaded: ${result.publicId}`);
      sendSuccess(res, result, 'Image uploaded successfully');
    } catch (err) {
      next(err);
    }
  }
);

router.post(
  '/room-gallery',
  authenticate,
  requireAdmin,
  upload.array('images', 10),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const files = req.files as Express.Multer.File[];
      if (!files?.length) throw BadRequestError('No images provided');

      const uploads = await Promise.all(
        files.map((f) => uploadToCloudinary(f.buffer, 'cck/rooms/gallery'))
      );

      sendSuccess(res, uploads, 'Gallery uploaded successfully');
    } catch (err) {
      next(err);
    }
  }
);

export default router;
