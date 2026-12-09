 const cloudinary = require('cloudinary').v2;

 cloudinary.config({
    cloud_name: process.env.CLOUDIINARY_CLOUD_NAME,
    api_key: process.env.CLOUDIINARY_API_KEY,
    api_secret: process.env.CLOUDIINARY_SECRET_KEY
 })

 module.exports = cloudinary;