import cloudinary from "./cloudinary.js";

const uploadToCloudinary = (fileBuffer, resourceType) => {

    return new Promise((resolve, reject) => {

        const stream = cloudinary.uploader.upload_stream(
            {
                folder: "food-app",
                resource_type: resourceType
            },

            (error, result) => {

                if (error) {
                    return reject(error);
                }

                resolve(result);
            }
        );

        stream.end(fileBuffer);

    });
};

export default uploadToCloudinary;