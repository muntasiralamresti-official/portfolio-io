import { NextResponse } from "next/server";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/auth";
import Project from "@/lib/models/Project";
import Experience from "@/lib/models/Experience";
import Certificate from "@/lib/models/Certificate";
import Skill from "@/lib/models/Skill";

export async function GET(req) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (!isMongoConfigured()) {
    return NextResponse.json({
      configured: false,
      connected: false,
      error: "MONGODB_URI is not set in .env yet.",
    });
  }

  try {
    await connectDB();
    const [projects, experiences, certificates, skills] = await Promise.all([
      Project.countDocuments(),
      Experience.countDocuments(),
      Certificate.countDocuments(),
      Skill.countDocuments(),
    ]);
    return NextResponse.json({
      configured: true,
      connected: true,
      counts: { projects, experiences, certificates, skills },
    });
  } catch (error) {
    return NextResponse.json({
      configured: true,
      connected: false,
      error: error.message,
    });
  }
}
