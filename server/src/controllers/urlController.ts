import { Request, Response, NextFunction } from 'express';
import * as urlService from '../services/urlService';
import { isValidUrl } from '../utils/validator';


export const createShort = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { originalUrl, customId } = req.body;
        if (!originalUrl || !isValidUrl(originalUrl)) {
            return res.status(400).json({ message: 'Invalid URL' });
        }


        const created = await urlService.createShortUrl(originalUrl, customId);
        return res.status(201).json({
            originalUrl: created.originalUrl,
            shortId: created.shortId
        });
    } catch (err: any) {
        next(err);
    }
};


export const redirect = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: 'Missing id parameter' });
        }
        const url = await urlService.findByShortId(id);
        if (!url) return res.status(404).json({ message: 'Not found' });
        await urlService.incrementClicks(url._id.toString());
        return res.redirect(url.originalUrl);
    } catch (err) {
        next(err);
    }
};

export const stats = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: 'Missing id parameter' });
        }
        const url = await urlService.findByShortId(id);
        if (!url) return res.status(404).json({ message: 'Not found' });
        return res.json({ originalUrl: url.originalUrl, clicks: url.clicks, createdAt: url.createdAt });
    } catch (err) {
        next(err);
    }
};