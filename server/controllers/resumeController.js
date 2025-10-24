import imagekit from "../config/imagekit.js";
import Resume from "../models/Resume.js";
import fs from "fs";
export const createResume = async (req, res) => {
  try {
    const userId = req.userId;
    const { title } = req.body;

    const newResume = await Resume.create({ userId, title });
    return res
      .status(201)
      .json({ message: "Resume created successfully", resume: newResume });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const deletedResume = async (req, res) => {
  try {
    const userId = req.userId;
    const { resumeId } = req.params;

    await Resume.findOneAndDelete({ userId, _id: resumeId });
    return res.status(201).json({ message: "Resume deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// export const GetResumeById = async (req, res) => {
//   try {
//     const userId = req.userId;
//     const { resumeId } = req.params;

//     const resume = await Resume.findOne({ userId, _id: resumeId });
//     if (!resume) {
//       return res.status(404).json({ message: "Resume not found" });
//     }
//     resume.__v = undefined;
//     resume.createdAt = undefined;
//     resume.updatedAt = undefined;
//     return res.status(200).json({ resume });
//   } catch (error) {
//     return res.status(500).json({ message: error.message });
//   }
// };


export const GetResumeById = async (req, res) => {
  try {
    const userId = req.userId;
    const { resumeId } = req.params;

    const resume = await Resume.findOne({ userId, _id: resumeId });
    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    // Normalize skills for frontend
    if (resume.skills && typeof resume.skills === "object" && !Array.isArray(resume.skills)) {
      resume.skills = Object.values(resume.skills).flat();
    }

    // Remove internal fields
    resume.__v = undefined;
    resume.createdAt = undefined;
    resume.updatedAt = undefined;

    return res.status(200).json({ resume }); // ✅ proper success code
  } catch (error) {
    console.error("Error in GetResumeById:", error);
    return res.status(500).json({ message: error.message });
  }
};

export const getPublicResumeById = async (req, res) => {
  try {
    const { resumeId } = req.params;
    const resume = await Resume.findOne({ public: true, _id: resumeId });

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }
    return res.status(200).json({ resume });
  } catch (error) {
    return res.status(404).json({ message: error.message });
  }
};

export const updateResume = async (req, res) => {
  try {
    const userId = req.userId;
    const { resumeId, resumeData, removeBackground } = req.body;
    const image = req.file;
    // let resumeDataCopy = JSON.parse(JSON.stringify(resumeData));
     // ✅ Fix: Handle both string and object formats safely
    let resumeDataCopy =
      typeof resumeData === "string"
        ? JSON.parse(resumeData)
        : JSON.parse(JSON.stringify(resumeData));

    if (image) {
      const imageBufferData = fs.createReadStream(image.path);

      const response = await imagekit.files.upload({
        file: imageBufferData,
        fileName: "resume.png",
        folder: "user-resumes",
        transformations: {
          pre:
            "w-300,h-300,fo-face,z-0.75" +
            (removeBackground ? ",e-bgremove" : ""),
        },
      });
        // ✅ Fix: Ensure personal_info exists
      if (!resumeDataCopy.personal_info) resumeDataCopy.personal_info = {};
      resumeDataCopy.personal_info.image = response.url;
    }

    const resume = await Resume.findOneAndUpdate(
      { userId, _id: resumeId },
      resumeDataCopy,
      { new: true }
    );
    return res.status(200).json({ message: "Saved SuccessFully", resume });
  } catch (error) {
    return res.status(404).json({ message: error.message });
  }
};


export const getAllResumes = async (req, res) => {
  try {
    const userId = req.userId;
    const resumes = await Resume.find({ userId }).sort({ updatedAt: -1 }); // latest first
    return res.status(200).json({ resumes });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
