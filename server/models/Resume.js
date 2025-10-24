import mongoose from "mongoose";

const ResumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      default: "Resume",
    },
    public: {
      type: Boolean,
      default: false,
    },
    template: {
      type: String,
      default: "classic",
    },
    accent_color: {
      type: String,
      default: "#3B82F6",
    },
    professional_summary: {
      type: String,
      default: "",
    },
    skills: {
      type: Array,
      default: [],
    },
    personal_info: {
      image: { type: String, default: "" },
      full_name: { type: String, default: "" },
      profession: { type: String, default: "" },
      email: { type: String, default: "" },
      phone: { type: String, default: "" }, // ✅ fixed typo
      address: { type: String, default: "" },
      website: { type: String, default: "" },
      linkedin: { type: String, default: "" },
    },
    experience: {
      type: Array,
      default: [],
    },
    education: {
      type: Array,
      default: [],
    },
    projects: {
      type: Array,
      default: [],
    },
  },
  {
    timestamps: true, // ✅ Correct place for timestamps
  }
);

const Resume = mongoose.model("Resume", ResumeSchema);
export default Resume;
