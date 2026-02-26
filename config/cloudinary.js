import dotenv from "dotenv";
dotenv.config();   // MUST BE FIRST

import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
  secure: true
});

console.log("Cloud name:", process.env.CLOUD_NAME);

export default cloudinary;
