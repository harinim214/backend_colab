import File from "../models/File.js";
import Team from "../models/Team.js";
import Activity from "../models/Activity.js";
import cloudinary from "../config/cloudinary.js";

   
export const uploadFile = async (req, res) => {
  try {

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded"
      });
    }

    console.log("Uploading file:", req.file);

   const result = await cloudinary.uploader.upload(req.file.path, {
  resource_type: "auto",
  folder: "attendance_files"
});
console.log("File URL:", result.secure_url);

   const file = await File.create({
  fileName: req.file.originalname,
  fileUrl: `http://localhost:5000/uploads/${req.file.filename}`,
  teamId: req.body.teamId,
  uploadedBy: req.user.id
});

    await Activity.create({
      user: req.user.id,
      action: "Uploaded file",
      file: file._id,
      team: req.body.teamId
    });

    res.status(201).json({
      success: true,
      file
    });

  } catch (error) {
    console.error("UPLOAD ERROR:", error);   
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* =========================
   GET FILES
========================= */
export const getFiles = async (req, res) => {
  try {
    const files = await File.find({ teamId: req.params.teamId })
      .populate("uploadedBy", "name email");

    res.json({ files });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

/* =========================
   DELETE FILE
========================= */
export const deleteFile = async (req, res) => {
  try {
    const file = await File.findById(req.params.fileId);
    if (!file)
      return res.status(404).json({
        success: false,
        message: "File not found"
      });

    const team = await Team.findById(file.teamId);

    const member = team.members.find(
      m => m.user.toString() === req.user.id
    );

    if (!member)
      return res.status(403).json({
        success: false,
        message: "Not a team member"
      });

    if (
      member.role !== "TEAM_LEAD" &&
      file.uploadedBy.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: "Cannot delete others file"
      });
    }

    await file.deleteOne();

    await Activity.create({
      user: req.user.id,
      action: "Deleted file",
      file: file._id,
      team: file.teamId
    });

    res.json({
      success: true,
      message: "File deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Delete failed"
    });
  }
};