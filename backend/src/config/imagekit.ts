import ImageKit from 'imagekit';

export const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY || 'public_Knb4uAqQaZfloQTYRQzimfI4wA0=',
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY || 'private_ukeSXyyxPbzEwGP9q++4qDJihu8=',
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT || 'https://ik.imagekit.io/poojabandhar',
});

export function getImageKitAuthParams() {
  return imagekit.getAuthenticationParameters();
}
