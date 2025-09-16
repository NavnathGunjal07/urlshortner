import * as validUrl from 'valid-url';


export const isValidUrl = (url: string) => {
return validUrl.isWebUri(url) !== undefined;
};