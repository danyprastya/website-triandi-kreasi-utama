"use client";

import React, { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Container } from "@/components/primitives/Container";
import { Button } from "@/components/primitives/Button";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionHeader } from "@/components/patterns/SectionHeader";
import { ProjectCard } from "@/components/patterns/ProjectCard";
import { LightboxModal } from "@/components/patterns/LightboxModal";
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";

export interface PortfolioSectionProps {
  mode?: "home" | "full";
}

interface PortfolioGridCardProps {
  project: ProjectItem;
  index: number;
  columns: number;
  colSpanClass: string;
  isDark: boolean;
  isFeatured: boolean;
  hasInteractedWithFilter: boolean;
  onSelect: (project: ProjectItem) => void;
}

/**
 * Each card observes its OWN vertical center on first scroll-in, so Row 2/3/4
 * only animate once the user actually scrolls to that row's middle.
 * Once the user clicks a category filter tab, filtered cards animate in immediately.
 */
function PortfolioGridCard({
  project,
  index,
  columns,
  colSpanClass,
  isDark,
  isFeatured,
  hasInteractedWithFilter,
  onSelect,
}: PortfolioGridCardProps) {
  const anchorRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(anchorRef, {
    once: true,
    margin: "1200px 0px -16% 0px",
  });

  const shouldShow = hasInteractedWithFilter || isInView;
  const colDelay = hasInteractedWithFilter
    ? Math.min(index * 0.045, 0.25)
    : (index % columns) * 0.095 + 0.05;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 26, scale: 0.975 }}
      animate={
        shouldShow
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 26, scale: 0.975 }
      }
      exit={{
        opacity: 0,
        scale: 0.95,
        transition: { duration: 0.18 },
      }}
      transition={{
        duration: 0.58,
        delay: colDelay,
        ease: [0.22, 1, 0.36, 1],
        layout: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
      }}
      className={`relative ${colSpanClass}`}
    >
      <span
        ref={anchorRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 h-px w-px"
        style={{ top: "min(50%, 180px)" }}
      />
      <ProjectCard
        project={project}
        variant={isDark ? "dark" : "light"}
        featured={isFeatured}
        onSelect={onSelect}
      />
    </motion.div>
  );
}

export function PortfolioSection({ mode = "home" }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>("Semua");
  const [hasFiltered, setHasFiltered] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [slideDirection, setSlideDirection] = useState<number>(0);

  const isDark = mode === "home";

  const visibleProjects = useMemo(() => {
    const base =
      mode === "home" ? projects.filter((p) => p.featuredOnHome) : projects;
    if (activeCategory === "Semua") return base;
    return base.filter((p) => p.category === activeCategory);
  }, [activeCategory, mode]);

  const selectedIndex = selectedProject
    ? visibleProjects.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const handleCategoryChange = (category: ProjectCategory) => {
    setHasFiltered(true);
    setActiveCategory(category);
  };

  const handleOpenProject = (project: ProjectItem) => {
    setSlideDirection(0);
    setSelectedProject(project);
  };

  const handlePrev =
    selectedIndex >= 0 && visibleProjects.length > 1
      ? () => {
          setSlideDirection(-1);
          const prevIdx =
            (selectedIndex - 1 + visibleProjects.length) %
            visibleProjects.length;
          setSelectedProject(visibleProjects[prevIdx]);
        }
      : undefined;

  const handleNext =
    selectedIndex >= 0 && visibleProjects.length > 1
      ? () => {
          setSlideDirection(1);
          const nextIdx = (selectedIndex + 1) % visibleProjects.length;
          setSelectedProject(visibleProjects[nextIdx]);
        }
      : undefined;

  return (
    <section
      className={
        isDark
          ? "bg-brand-700 py-16 text-ink-inverse sm:py-20 lg:py-24"
          : "py-14 sm:py-16 lg:py-20"
      }
    >
      <Container>
        {isDark && (
          <SectionHeader
            eyebrow="Portofolio Projek"
            title="Pelayanan dengan Tingkat Presisi yang Akurat dan Terpercaya"
            description="Cuplikan pekerjaan konstruksi, infrastruktur, dan hunian yang telah kami tangani."
            inverse
            action={
              <Button href="/projek" variant="inverse">
                Lihat Semua Projek
              </Button>
            }
          />
        )}

        {/* Filter Controls */}
        <Reveal delay={0.05} className={isDark ? "mt-8" : "mb-8"}>
          <div
            role="group"
            aria-label="Filter kategori proyek"
            className="flex flex-wrap gap-2"
          >
            {projectCategories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleCategoryChange(category)}
                  className={`relative min-h-[44px] overflow-hidden rounded-md border px-4 py-2 text-sm font-semibold transition-colors duration-fast ${
                    isDark
                      ? isSelected
                        ? "border-surface-card bg-surface-card text-brand-800 shadow-xs"
                        : "border-brand-400 bg-brand-800 text-ink-inverse hover:border-brand-200 hover:bg-brand-900"
                      : isSelected
                      ? "border-brand-600 bg-brand-600 text-ink-inverse shadow-xs"
                      : "border-line-default bg-surface-card text-ink-secondary hover:border-brand-400 hover:bg-surface-subtle hover:text-brand-700"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Per-Card Center-Anchored Project Grid */}
        {visibleProjects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`mt-8 rounded-lg border p-8 text-center ${
              isDark
                ? "border-brand-600 bg-brand-800 text-ink-inverse-muted"
                : "border-line-subtle bg-surface-subtle text-ink-muted"
            }`}
          >
            <p className="text-base font-medium">
              Belum ada dokumentasi proyek pada kategori ini untuk tampilan
              ringkas.
            </p>
            <div className="mt-4">
              <Button
                variant={isDark ? "inverse" : "secondary"}
                size="sm"
                onClick={() => handleCategoryChange("Semua")}
              >
                Tampilkan Semua Kategori
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            layout
            className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-12"
          >
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => {
                const isFeatured =
                  activeCategory === "Semua" && index < 2 && mode === "home";
                const colSpanClass = isFeatured
                  ? "lg:col-span-6"
                  : "lg:col-span-4";
                const columns = isFeatured ? 2 : 3;

                return (
                  <PortfolioGridCard
                    key={project.id}
                    project={project}
                    index={isFeatured ? index : Math.max(0, index - (mode === "home" && activeCategory === "Semua" ? 2 : 0))}
                    columns={columns}
                    colSpanClass={colSpanClass}
                    isDark={isDark}
                    isFeatured={isFeatured}
                    hasInteractedWithFilter={hasFiltered}
                    onSelect={handleOpenProject}
                  />
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </Container>

      <LightboxModal
        project={selectedProject}
        direction={slideDirection}
        currentIndex={selectedIndex >= 0 ? selectedIndex : undefined}
        totalCount={visibleProjects.length}
        onClose={() => setSelectedProject(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
