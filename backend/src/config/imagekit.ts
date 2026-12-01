import ImageKit from 'imagekit';

let _imagekit: ImageKit | null = null;

export function getImageKit(): ImageKit {
  if (_imagekit) return _imagekit;
  const publicKey = process.env.IMAGEKIT_PUBLIC_KEY;
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  const urlEndpoint = process.env.IMAGEKIT_URL_ENDPOINT;

  if (!publicKey || !privateKey || !urlEndpoint) {
    throw new Error('IMAGEKIT_PUBLIC_KEY, IMAGEKIT_PRIVATE_KEY, and IMAGEKIT_URL_ENDPOINT must be configured');
  }

  _imagekit = new ImageKit({ publicKey, privateKey, urlEndpoint });
  return _imagekit;
}

export function getImageKitAuthParams() {
  return getImageKit().getAuthenticationParameters();
}
