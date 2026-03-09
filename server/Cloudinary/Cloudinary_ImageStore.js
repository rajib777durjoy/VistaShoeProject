import { v2 as cloudinary } from 'cloudinary';
import dotenv from "dotenv";
dotenv.config();


cloudinary.config({
    cloud_name:process.env.CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDINARY_SECRET_API_KEY 
});

const Cloudinary_ImageStore = async (Image_url) => {
    const uploadResult = await cloudinary.uploader
        .upload(Image_url, {
            public_id:'shoes',
        }
        )
        .catch((error) => {
            console.log(error);
        });

    // console.log('cloudinary_Image url::',uploadResult);
    return uploadResult?.secure_url;
};

export default Cloudinary_ImageStore;