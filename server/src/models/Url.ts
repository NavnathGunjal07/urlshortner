import { Schema, model } from 'mongoose';


export interface IUrl {
originalUrl: string;
shortId: string;
createdAt: Date;
clicks: number;
}


const UrlSchema = new Schema<IUrl>({
originalUrl: { type: String, required: true },
shortId: { type: String, required: true, unique: true, index: true },
createdAt: { type: Date, default: Date.now },
clicks: { type: Number, default: 0 }
});


export const UrlModel = model<IUrl>('Url', UrlSchema);