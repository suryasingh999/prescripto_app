import multer from "multer";
const storage = multer.diskStorage({
  filename: function (req, file, callback) {
    callback(null, file.originalname);
  },
});
const upload = multer({ storage });
export default upload;


//multer gives req.file functionality
//Multer adds req.file (for single upload) or req.files (for multiple uploads), which wouldn’t exist otherwise in Express.