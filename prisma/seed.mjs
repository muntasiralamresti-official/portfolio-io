import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const user = await prisma.user.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      password: hashedPassword,
    },
  });

  console.log('Admin user created: admin / admin123');

  // Insert Projects
  const projects = [
    {
      title: "Shopora E-Commerce",
      desc: "A full-featured, futuristic e-commerce platform with a product listing page, shopping cart, and live API data integration.",
      image: "/shopora.png",
      tech: "React,REST API,Tailwind CSS",
      github: "https://github.com/muntasiralamresti-official/Shopora",
      live: "https://shopora-mun.vercel.app/",
    },
    {
      title: "Purpl-x Social App",
      desc: "A modern social media web application concept featuring a dynamic feed, user profiles, and real-time API integration.",
      image: "/perpl-x.png",
      tech: "Next.js,Tailwind CSS,REST API",
      github: "https://github.com/muntasiralamresti-official/purpl-x",
      live: "https://purpl-x.vercel.app/",
    },
    {
      title: "Innovate Landing Page",
      desc: "A clean, professional SaaS business landing page built with semantic HTML and Bootstrap.",
      image: "/Innovate.png",
      tech: "HTML5,CSS3,Bootstrap",
      github: "https://github.com/muntasiralamresti-official/innovate",
      live: "https://innovate-mun.vercel.app/",
    }
  ];

  for (const p of projects) {
    await prisma.project.create({ data: p });
  }
  
  console.log("Seeded projects");

  // Insert Skills
  const skills = [
    { title: "Frontend Development", percentage: 90 },
    { title: "Full Stack Learning", percentage: 60 },
    { title: "UI/UX Design", percentage: 80 },
    { title: "Digital Marketing", percentage: 75 },
  ];

  for (const s of skills) {
    await prisma.skill.create({ data: s });
  }
  console.log("Seeded skills");

  // Insert Experiences
  const experiences = [
    {
      title: "Web Development",
      org: "Self-Directed Learning",
      date: "2025 — Present",
      desc: "Building modern, performant, and responsive web applications using React, Next.js, and Tailwind CSS.",
    },
    {
      title: "UI/UX Design with Figma",
      org: "Design Certification",
      date: "2025",
      desc: "Completed structured training in UI/UX design principles, covering wireframing, prototyping, design systems, and user-centered interface design in Figma.",
    }
  ];

  for (const e of experiences) {
    await prisma.experience.create({ data: e });
  }
  
  console.log("Seeded experiences");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
