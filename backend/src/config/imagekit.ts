import ImageKit from 'imagekit';

export const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY || 'public_demo_poojabhandar_key',
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY || 'private_demo_poojabhandar_key',
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT || 'https://ik.imagekit.io/poojabhandar',
});

export function getImageKitAuthParams() {
  return imagekit.getAuthenticationParameters();
}
