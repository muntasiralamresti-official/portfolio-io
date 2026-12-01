import mongoose from "mongoose";

const ExperienceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    org: { type: String, required: true, trim: true },
    date: { type: String, required: true, trim: true },
    location: { type: String, default: "", trim: true },
    current: { type: Boolean, default: false },
    desc: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export default mongoose.models.Experience || mongoose.model("Experience", ExperienceSchema);
