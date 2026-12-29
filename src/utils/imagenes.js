/**
 * Pide a Cloudinary una miniatura del tamaño indicado en vez de la foto
 * original. Las URLs de otros orígenes se devuelven sin cambios.
 */
export const miniatura = (url, px = 96) =>
  /^https?:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\//.test(url ?? '')
    ? url.replace('/image/upload/', `/image/upload/c_fill,w_${px},h_${px},q_auto,f_auto/`)
    : url;
