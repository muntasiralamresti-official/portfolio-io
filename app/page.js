import ClientWrapper from "@/components/ClientWrapper";
import WebThreads from "@/components/WebThreads";
import Hero from "@/sections/Hero";
import Currently from "@/sections/Currently";
import Services from "@/sections/Services";
import Skills from "@/sections/Skills";
import Projects from "@/sections/Projects";
import AgencySpotlight from "@/sections/AgencySpotlight";
import Experience from "@/sections/Experience";
import Certificates from "@/sections/Certificates";
import Contact from "@/sections/Contact";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import Project from "@/lib/models/Project";
import Skill from "@/lib/models/Skill";
import ExperienceModel from "@/lib/models/Experience";
import Certificate from "@/lib/models/Certificate";
import {
  defaultProjects,
  defaultSkills,
  defaultExperiences,
  defaultCertificates,
} from "@/lib/defaults";

export const revalidate = 60;

function serialize(docs) {
  return docs.map((doc) => ({
    ...doc,
    _id: doc._id.toString(),
    createdAt: doc.createdAt ? doc.createdAt.toISOString() : null,
    updatedAt: doc.updatedAt ? doc.updatedAt.toISOString() : null,
  }));
}

async function getPortfolioData() {
  if (!isMongoConfigured()) {
    return {
      projects: defaultProjects,
      skills: defaultSkills,
      experiences: defaultExperiences,
      certificates: defaultCertificates,
    };
  }

  try {
    await connectDB();
    const [projects, skills, experiences, certificates] = await Promise.all([
      Project.find({}).sort({ createdAt: -1 }).lean(),
      Skill.find({}).sort({ createdAt: -1 }).lean(),
      ExperienceModel.find({}).sort({ createdAt: -1 }).lean(),
      Certificate.find({}).sort({ createdAt: -1 }).lean(),
    ]);

    return {
      projects: projects.length ? serialize(projects) : defaultProjects,
      skills: skills.length ? serialize(skills) : defaultSkills,
      experiences: experiences.length ? serialize(experiences) : defaultExperiences,
      certificates: certificates.length ? serialize(certificates) : defaultCertificates,
    };
  } catch {
    return {
      projects: defaultProjects,
      skills: defaultSkills,
      experiences: defaultExperiences,
      certificates: defaultCertificates,
    };
  }
}

export default async function Home() {
  const { projects, skills, experiences, certificates } = await getPortfolioData();

  return (
    <main className="relative min-h-screen bg-[#050507] text-white overflow-x-clip">
      <ClientWrapper>
        <WebThreads />
        <Hero />
        <Currently />
        <Services />
        <Skills skills={skills} />
        <AgencySpotlight projectCount={projects.length} />
        <Projects projects={projects} />
        <Experience experiences={experiences} />
        <Certificates certificates={certificates} />
        <Contact />
      </ClientWrapper>
    </main>
  );
}
