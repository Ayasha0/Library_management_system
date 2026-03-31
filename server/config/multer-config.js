import multer from "multer";

const storage = multer.memoryStorage(); // Memory Storage
const upload = multer({storage});

export default upload;
