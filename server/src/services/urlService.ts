import { UrlModel } from '../models/Url';
import { generateShortId } from '../utils/shortid';


export const createShortUrl = async (originalUrl: string, customId?: string) => {
    let shortId = customId || generateShortId();


// ensure uniqueness — try a few times
for (let i = 0; i < 5; i++) {
const exists = await UrlModel.findOne({ shortId });
if (!exists) break;
if (!customId) {
// collision, regenerate
shortId = generateShortId();
} else {
throw new Error('Custom short id already in use');
}
}


const doc = await UrlModel.create({ originalUrl, shortId });
return doc;
};


export const findByShortId = async (shortId: string) => {
return UrlModel.findOne({ shortId });
};


export const incrementClicks = async (id: string) => {
return UrlModel.findByIdAndUpdate(id, { $inc: { clicks: 1 } }, { new: true });
};