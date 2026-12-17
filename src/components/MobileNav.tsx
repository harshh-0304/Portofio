"use client";

import { User, Briefcase, Folder, Code2, Mail } from "lucide-react";

const navItems = [
  { id: "profile", label: "PROFILE", Icon: User },
  { id: "experience", label: "WORK", Icon: Briefcase },
  { id: "projects", label: "PROJECTS", Icon: Folder },
  { id: "skills", label: "SKILLS", Icon: Code2 },
  { id: "contact", label: "CONTACT", Icon: Mail },
];

interface Props {
  activeSection: string;
  onNavigate: (key: string) => void;
}

export default function MobileNav({ activeSection, onNavigate }: Props) {
  const resolvedActive =
    activeSection === "overview"
      ? "profile"
      : activeSection === "education" || activeSection === "operations"
      ? "skills"
      : activeSection === "github"
      ? "projects"
      : activeSection;

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden"
      style={{
        background: "rgba(3,10,14,0.96)",
        borderTop: "1px solid rgba(0,212,255,0.16)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
      }}
    >
      <div className="flex items-center justify-around h-16">
        {navItems.map(({ id, label, Icon }) => {
          const isActive = resolvedActive === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              aria-label={label}
              aria-current={isActive ? "page" : undefined}
              className="flex flex-col items-center justify-center gap-1 flex-1 h-full relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400"
            >
              {isActive && (
                <div
                  className="absolute top-0 inset-x-4 h-[2px] rounded-full bg-cyan-400"
                  style={{ boxShadow: "0 0 8px rgba(0,212,255,0.7)" }}
                />
              )}
              <Icon
                size={19}
                aria-hidden="true"
                style={{
                  color: isActive ? "#00D4FF" : "rgba(226,240,247,0.45)",
                  filter: isActive ? "drop-shadow(0 0 8px rgba(0,212,255,0.55))" : "none",
                  transition: "color 0.15s ease",
                }}
              />
              <span
                className="text-[10px] font-mono tracking-wider"
                style={{
                  color: isActive ? "#00D4FF" : "rgba(226,240,247,0.5)",
                  fontWeight: isActive ? 600 : 400,
                }}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
