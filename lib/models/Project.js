import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    desc: { type: String, required: true, trim: true },
    image: { type: String, default: "", trim: true },
    tech: { type: String, default: "", trim: true },
    github: { type: String, default: "", trim: true },
    live: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

export default mongoose.models.Project || mongoose.model("Project", ProjectSchema);
