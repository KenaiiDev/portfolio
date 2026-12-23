"use client";

import LocalSwitch from "@/components/LocalSwitch";
import Experience from "@/components/Experience";
import { FeaturedProjectCard, ProjectCard } from "@/components/ProjectCard";
import { PROJECTS } from "@/constants/projects";
import { TECH_CATEGORIES } from "@/constants/technologies";
import { SITE_CONFIG } from "@/constants/metadata";

type Props = {
  lang: "en" | "es";
  translations: {
    greetings: string;
    name: string;
    lastName: string;
    subtitle: string;
    cvLink: string;
    cvAlt: string;
    getInTouch: string;
    contact: string;
    aboutMe: string;
    aboutMeText: string;
    experienceTitle: string;
    expFreelanceRole: string;
    expFreelanceCompany: string;
    expFreelanceDate: string;
    expFreelanceDesc: string;
    expMsaRole: string;
    expMsaCompany: string;
    expMsaDate: string;
    expMsaDesc: string;
    expMmRole: string;
    expMmCompany: string;
    expMmDate: string;
    expMmDesc: string;
    projectsTitle: string;
  };
};

export default function HomeContent({ lang, translations: t }: Props) {
  return (
    <div className="min-h-screen text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <header className="mb-16">
          <div className="flex items-center justify-end mb-6">
            <LocalSwitch locale={lang} />
          </div>

          <div className="text-center mb-10">
            <p className="text-periwinkle-gray-300 text-base mb-3">
              {t.greetings}
            </p>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-1">
              {t.name}
            </h1>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-purple-haze-400">
              {t.lastName}
            </h1>
            <p className="text-periwinkle-gray-300 mt-3 text-xl sm:text-2xl">
              {t.subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 mb-10">
            <a
              href={t.cvLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3 border border-periwinkle-gray-700 text-periwinkle-gray-400 hover:text-white hover:border-periwinkle-gray-500 transition-colors text-base rounded-xl text-center"
            >
              {t.cvAlt}
            </a>
            <a
              href={`mailto:${SITE_CONFIG.links.email}`}
              className="w-full sm:w-auto px-6 py-3 bg-purple-haze-600 hover:bg-purple-haze-500 text-white text-base rounded-xl transition-colors text-center"
            >
              {t.getInTouch}
            </a>
          </div>

          <div className="flex flex-col md:flex-row gap-4 items-stretch">
            <div className="flex-1 bg-periwinkle-gray-900 border border-periwinkle-gray-800 rounded-2xl p-6">
              <p className="text-sm uppercase tracking-widest text-periwinkle-gray-300 mb-4">
                {t.aboutMe}
              </p>
              <p className="text-periwinkle-gray-300 text-lg leading-relaxed">
                {t.aboutMeText}
              </p>
            </div>
            <div className="flex-1 md:max-w-xs bg-periwinkle-gray-900 border border-periwinkle-gray-800 rounded-2xl p-6">
              <p className="text-sm uppercase tracking-widest text-periwinkle-gray-300 mb-4">
                Stack
              </p>
              <div className="space-y-4">
                {TECH_CATEGORIES.map((category) => (
                  <div key={category.name}>
                    <p className="text-xs text-periwinkle-gray-300 mb-2">
                      {category.label}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {category.items.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-2 py-1 bg-periwinkle-gray-800 text-periwinkle-gray-100 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </header>

        <section className="mb-16">
          <h2 className="text-sm uppercase tracking-widest text-periwinkle-gray-300 mb-6">
            {t.experienceTitle}
          </h2>
          <Experience
            experiences={[
              {
                role: t.expFreelanceRole,
                company: t.expFreelanceCompany,
                date: t.expFreelanceDate,
                description: t.expFreelanceDesc,
              },
              {
                role: t.expMsaRole,
                company: t.expMsaCompany,
                date: t.expMsaDate,
                description: t.expMsaDesc,
              },
              {
                role: t.expMmRole,
                company: t.expMmCompany,
                date: t.expMmDate,
                description: t.expMmDesc,
              },
            ]}
          />
        </section>

        <section className="mb-16">
          <h2 className="text-sm uppercase tracking-widest text-periwinkle-gray-300 mb-6">
            {t.projectsTitle}
          </h2>
          <div className="space-y-6 mb-6">
            {PROJECTS.filter((project) => project.featured).map((project) => (
              <FeaturedProjectCard
                key={project.repoURL}
                project={project}
                lang={lang}
              />
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS.filter((project) => !project.featured).map((project) => (
              <ProjectCard
                key={project.repoURL}
                project={project}
                lang={lang}
              />
            ))}
          </div>
        </section>

        <section className="border-t border-periwinkle-gray-800 pt-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-center sm:text-left">
            <div>
              <p className="text-sm uppercase tracking-widest text-periwinkle-gray-300 mb-2">
                {t.contact}
              </p>
              <p className="text-periwinkle-gray-400 text-base break-all">
                {SITE_CONFIG.links.email}
              </p>
            </div>
            <div className="flex gap-4 justify-center sm:justify-end">
              <a
                href={SITE_CONFIG.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-periwinkle-gray-400 hover:text-white transition-colors text-base"
              >
                GitHub
              </a>
              <a
                href={SITE_CONFIG.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-periwinkle-gray-400 hover:text-white transition-colors text-base"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
