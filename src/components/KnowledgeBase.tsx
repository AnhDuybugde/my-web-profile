"use client";

import { motion } from "framer-motion";
import { BookOpen, Brain, Network, FileText, ExternalLink } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import RevealOnScroll from "./RevealOnScroll";

interface KnowledgeNode {
  title: string;
  description: string;
  icon: React.ElementType;
  tags: string[];
  link?: string;
  color: string;
}

const knowledgeNodes: KnowledgeNode[] = [
  {
    title: "Deep Learning Notes",
    description:
      "Comprehensive notes on CNN architectures, attention mechanisms, transformers, and training strategies.",
    icon: Brain,
    tags: ["PyTorch", "Transformers", "ResNet", "YOLO"],
    color: "#6366f1",
  },
  {
    title: "Computer Vision Pipeline",
    description:
      "End-to-end workflows for image classification, object detection, segmentation, and OCR systems.",
    icon: Network,
    tags: ["OpenCV", "ONNX", "TensorRT", "Albumentations"],
    color: "#8b5cf6",
  },
  {
    title: "MLOps Handbook",
    description:
      "Best practices for model versioning, experiment tracking, CI/CD for ML, and deployment strategies.",
    icon: FileText,
    tags: ["MLflow", "DVC", "Docker", "Kubernetes"],
    color: "#ec4899",
  },
  {
    title: "Research Paper Reviews",
    description:
      "Summaries and critical reviews of influential papers in CV, NLP, and data imputation methods.",
    icon: BookOpen,
    tags: ["Arxiv", "CVPR", "NeurIPS", "NotebookLM"],
    color: "#14b8a6",
  },
];

const blogPosts = [
  {
    title: "Building a Production OCR Pipeline with Python",
    date: "April 2025",
    readTime: "8 min read",
    excerpt:
      "A step-by-step guide to building a robust OCR system using Tesseract, OpenCV, and custom deep learning models.",
  },
  {
    title: "My Journey into Geospatial AI",
    date: "March 2025",
    readTime: "6 min read",
    excerpt:
      "How I combined satellite imagery with deep learning to create meaningful geospatial insights.",
  },
  {
    title: "Docker for ML Engineers: A Practical Guide",
    date: "February 2025",
    readTime: "10 min read",
    excerpt:
      "Everything I wish I knew about containerizing ML models and building reproducible training environments.",
  },
];

export default function KnowledgeBase() {
  return (
    <SectionWrapper
      id="knowledge"
      title="Knowledge Base & Blog"
      subtitle="How I organize knowledge and share what I learn"
      alt
    >
      {/* Knowledge Graph Section */}
      <RevealOnScroll>
        <div className="mb-16">
          <h3 className="text-xl font-semibold text-foreground mb-2 flex items-center gap-2">
            <Network size={20} className="text-accent" />
            My Obsidian Knowledge Graph
          </h3>
          <p className="text-muted text-sm mb-8">
            I use Obsidian to build an interconnected knowledge base. Here are my core
            knowledge domains:
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {knowledgeNodes.map((node, i) => (
              <RevealOnScroll key={node.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="relative p-5 rounded-2xl border border-card-border bg-card-bg overflow-hidden group hover:border-accent/40 transition-all duration-300"
                >
                  {/* Glow */}
                  <div
                    className="absolute top-0 right-0 w-20 h-20 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"
                    style={{ background: node.color }}
                  />

                  <node.icon
                    size={28}
                    className="mb-3"
                    style={{ color: node.color }}
                  />
                  <h4 className="font-semibold text-foreground text-sm mb-2">
                    {node.title}
                  </h4>
                  <p className="text-xs text-muted leading-relaxed mb-3">
                    {node.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {node.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-[10px] rounded-md bg-muted-bg text-muted font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </RevealOnScroll>

      {/* Blog Posts Section */}
      <RevealOnScroll>
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-2 flex items-center gap-2">
            <BookOpen size={20} className="text-accent" />
            Latest Blog Posts
          </h3>
          <p className="text-muted text-sm mb-8">
            Sharing insights, tutorials, and lessons from my AI journey.
          </p>

          <div className="space-y-4">
            {blogPosts.map((post, i) => (
              <RevealOnScroll key={post.title} delay={i * 0.08}>
                <motion.article
                  whileHover={{ x: 8 }}
                  className="group flex items-start gap-4 p-4 rounded-xl border border-card-border bg-card-bg hover:border-accent/40 transition-all duration-300 cursor-pointer"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-accent/20 to-accent-secondary/20 flex items-center justify-center">
                    <FileText size={20} className="text-accent" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground group-hover:text-accent transition-colors flex items-center gap-2">
                      {post.title}
                      <ExternalLink
                        size={14}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </h4>
                    <p className="text-xs text-muted mt-1">{post.excerpt}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-muted">
                      <span>{post.date}</span>
                      <span>·</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </motion.article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </SectionWrapper>
  );
}
