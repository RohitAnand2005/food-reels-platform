
const ImageKitModule = require("@imagekit/nodejs");

const ImageKit = ImageKitModule.default;
const { toFile } = ImageKitModule;

const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
});

async function uploadFile(fileBuffer, fileName) {
    const file = await toFile(fileBuffer, fileName);

    const result = await imagekit.files.upload({
        file,
        fileName,
        folder: "/food-videos",
        useUniqueFileName: true
    });

    return result;
}

module.exports = {
    uploadFile
};
