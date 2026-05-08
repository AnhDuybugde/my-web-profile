"use client";

import { motion } from "framer-motion";
import { Mail, Heart } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";

export default function Footer() {
  return (
    <footer className="py-8 border-t border-card-border bg-section-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1 text-sm text-muted">
            <span>© {new Date().getFullYear()} Anh Duy. Made with</span>
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Heart size={14} className="text-red-500 fill-red-500" />
            </motion.span>
            <span>and lots of ☕</span>
          </div>

          <div className="flex items-center gap-4">
            {[
              { icon: GithubIcon, href: "https://github.com/AnhDuyBugde", label: "GitHub" },
              { icon: LinkedinIcon, href: "https://www.linkedin.com/in/anh-duy-le-ho-531053386", label: "LinkedIn" },
              { icon: Mail, href: "mailto:jloy541411@gmail.com", label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                className="text-muted hover:text-accent transition-colors"
                aria-label={label}
              >
                <Icon width={18} height={18} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
