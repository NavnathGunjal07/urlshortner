const alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';


export const generateShortId = (length = 7) => {
let id = '';
for (let i = 0; i < length; i++) id += alphabet[Math.floor(Math.random() * alphabet.length)];
return id;
};