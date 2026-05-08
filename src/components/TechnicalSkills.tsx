"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import RevealOnScroll from "./RevealOnScroll";

interface Skill {
  name: string;
  icon: string;
}

interface SkillCategory {
  title: string;
  color: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "AI / ML",
    color: "#6366f1",
    skills: [
      { name: "PyTorch", icon: "🔥" },
      { name: "TensorFlow", icon: "🧠" },
      { name: "OpenCV", icon: "👁️" },
      { name: "Scikit-learn", icon: "📊" },
      { name: "HuggingFace", icon: "🤗" },
      { name: "YOLO", icon: "🎯" },
    ],
  },
  {
    title: "MLOps",
    color: "#8b5cf6",
    skills: [
      { name: "Docker", icon: "🐳" },
      { name: "MLflow", icon: "📈" },
      { name: "FastAPI", icon: "⚡" },
      { name: "GCP", icon: "☁️" },
      { name: "CI/CD", icon: "🔄" },
      { name: "DVC", icon: "📦" },
    ],
  },
  {
    title: "Geospatial",
    color: "#ec4899",
    skills: [
      { name: "GDAL", icon: "🌍" },
      { name: "Rasterio", icon: "🛰️" },
      { name: "GeoPandas", icon: "🗺️" },
      { name: "QGIS", icon: "📍" },
      { name: "PostGIS", icon: "🗄️" },
      { name: "Leaflet", icon: "🍃" },
    ],
  },
  {
    title: "Web Dev",
    color: "#14b8a6",
    skills: [
      { name: "Next.js", icon: "▲" },
      { name: "React", icon: "⚛️" },
      { name: "TypeScript", icon: "📘" },
      { name: "Tailwind", icon: "💨" },
      { name: "Node.js", icon: "💚" },
      { name: "PostgreSQL", icon: "🐘" },
    ],
  },
];

export default function TechnicalSkills() {
  return (
    <SectionWrapper
      id="skills"
      title="Technical Skills"
      subtitle="Technologies and tools I work with daily"
      alt
    >
      <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
        {skillCategories.map((category, catIdx) => (
          <RevealOnScroll key={category.title} delay={catIdx * 0.1}>
            <OrbitingCircle category={category} index={catIdx} />
          </RevealOnScroll>
        ))}
      </div>
    </SectionWrapper>
  );
}

function OrbitingCircle({
  category,
  index,
}: {
  category: SkillCategory;
  index: number;
}) {
  const radius = 120;
  const duration = 20 + index * 5;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-[300px] h-[300px] flex items-center justify-center">
        {/* Orbit Ring */}
        <div
          className="absolute rounded-full border border-dashed opacity-20"
          style={{
            width: radius * 2,
            height: radius * 2,
            borderColor: category.color,
          }}
        />

        {/* Second Orbit Ring */}
        <div
          className="absolute rounded-full border border-dashed opacity-10"
          style={{
            width: radius * 2.4,
            height: radius * 2.4,
            borderColor: category.color,
          }}
        />

        {/* Center Label */}
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="relative z-10 w-20 h-20 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg"
          style={{
            background: `linear-gradient(135deg, ${category.color}, ${category.color}dd)`,
            boxShadow: `0 0 30px ${category.color}40`,
          }}
        >
          {category.title}
        </motion.div>

        {/* Orbiting Skills */}
        {category.skills.map((skill, i) => {
          const angle = (360 / category.skills.length) * i;
          return (
            <motion.div
              key={skill.name}
              className="absolute"
              style={{
                width: 300,
                height: 300,
                top: 0,
                left: 0,
              }}
              animate={{
                rotate: [angle, angle + 360],
              }}
              transition={{
                duration: duration,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <motion.div
                className="absolute"
                style={{
                  top: "50%",
                  left: "50%",
                  marginTop: -radius,
                  marginLeft: -22,
                }}
                animate={{
                  rotate: [-angle, -(angle + 360)],
                }}
                transition={{
                  duration: duration,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <motion.div
                  whileHover={{ scale: 1.3 }}
                  className="w-11 h-11 rounded-xl border border-card-border bg-card-bg flex items-center justify-center cursor-pointer shadow-md hover:shadow-lg transition-shadow group relative"
                  style={{
                    boxShadow: `0 2px 10px ${category.color}15`,
                  }}
                >
                  <span className="text-lg">{skill.icon}</span>
                  {/* Tooltip */}
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <span
                      className="px-2 py-1 rounded text-[10px] font-semibold whitespace-nowrap text-white"
                      style={{ background: category.color }}
                    >
                      {skill.name}
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
