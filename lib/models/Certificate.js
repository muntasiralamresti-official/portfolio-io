import mongoose from "mongoose";

const CertificateSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    issuer: { type: String, required: true, trim: true },
    year: { type: String, required: true, trim: true },
    desc: { type: String, default: "", trim: true },
    image: { type: String, default: "", trim: true },
    certificateUrl: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

export default mongoose.models.Certificate || mongoose.model("Certificate", CertificateSchema);
