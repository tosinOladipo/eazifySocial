import 'dotenv/config';
import ImageKit, { toFile } from '@imagekit/nodejs';


const client = new ImageKit({
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY!,
});


export const uploadImage = async (image: Express.Multer.File) => {
  try {
    const file = await toFile(image.buffer, image.originalname, {
      type: image.mimetype,
    });

    const result = await client.files.upload({
      file,
      fileName: image.originalname,
      isPublished: true,
      folder: "eazifysocial",
    });

    return result.url;

  } catch (error) {
    console.error("ImageKit upload error:", error);
    throw error;
  }
};