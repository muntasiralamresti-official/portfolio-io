import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/auth";
import Project from "@/lib/models/Project";
import Experience from "@/lib/models/Experience";
import Certificate from "@/lib/models/Certificate";
import Skill from "@/lib/models/Skill";
import {
  defaultProjects,
  defaultExperiences,
  defaultCertificates,
  defaultSkills,
} from "@/lib/defaults";

function stripIds(list) {
  return list.map(({ _id, ...rest }) => rest);
}

export async function POST(req) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    await connectDB();

    const [pCount, eCount, cCount, sCount] = await Promise.all([
      Project.countDocuments(),
      Experience.countDocuments(),
      Certificate.countDocuments(),
      Skill.countDocuments(),
    ]);

    if (pCount === 0) await Project.insertMany(stripIds(defaultProjects));
    if (eCount === 0) await Experience.insertMany(stripIds(defaultExperiences));
    if (cCount === 0) await Certificate.insertMany(stripIds(defaultCertificates));
    if (sCount === 0) await Skill.insertMany(stripIds(defaultSkills));

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
