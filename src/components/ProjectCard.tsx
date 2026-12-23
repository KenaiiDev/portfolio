import Image from "next/image";
import type { ProjectType } from "@/constants/projects";

type Props = {
  project: ProjectType;
  lang: "en" | "es";
};

const cardStyles =
  "bg-periwinkle-gray-900 border border-periwinkle-gray-800 rounded-2xl p-6 hover:border-periwinkle-gray-700 transition-colors";

function CliBadge() {
  return (
    <span className="absolute top-2 right-2 px-2 py-1 bg-purple-haze-600/90 backdrop-blur text-white text-xs font-medium rounded-md">
      CLI
    </span>
  );
}

function TechList({ tech }: { tech: string[] }) {
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {tech.map((item) => (
        <span
          key={item}
          className="text-xs px-2 py-1 bg-periwinkle-gray-800 text-periwinkle-gray-100 rounded"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function ProjectLinks({ project }: { project: ProjectType }) {
  return (
    <div className="flex gap-4">
      <a
        href={project.repoURL}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-periwinkle-gray-300 hover:text-white transition-colors"
      >
        Repo →
      </a>
      {project.liveURL && (
        <a
          href={project.liveURL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-purple-haze-300 hover:text-purple-haze-200 transition-colors"
        >
          Live →
        </a>
      )}
    </div>
  );
}

export function FeaturedProjectCard({ project, lang }: Props) {
  const { title, description, highlights } = project[lang];

  return (
    <article
      className={`${cardStyles} flex flex-col md:flex-row gap-6 md:items-center`}
    >
      <div className="w-full md:w-1/2 shrink-0 rounded-xl overflow-hidden relative">
        <Image
          src={`/images/projects/${project.image}.webp`}
          alt={title}
          width={1280}
          height={720}
          sizes="(min-width: 768px) 480px, 100vw"
          className="w-full aspect-video object-cover object-left-top"
        />
        {project.type === "cli" && <CliBadge />}
      </div>
      <div>
        <h3 className="text-white font-medium text-2xl mb-2">{title}</h3>
        <p className="text-periwinkle-gray-200 text-base mb-4">{description}</p>
        {highlights && (
          <ul className="list-disc pl-5 space-y-2 mb-4 text-sm text-periwinkle-gray-300">
            {highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        )}
        <TechList tech={project.tech} />
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

export function ProjectCard({ project, lang }: Props) {
  const { title, description } = project[lang];

  return (
    <article className={cardStyles}>
      <div className="w-full rounded-xl mb-4 overflow-hidden relative">
        <Image
          src={`/images/projects/${project.image}.webp`}
          alt={title}
          width={960}
          height={540}
          sizes="(min-width: 768px) 430px, 100vw"
          className="w-full aspect-video object-cover object-top"
        />
        {project.type === "cli" && <CliBadge />}
      </div>
      <h3 className="text-white font-medium text-lg mb-2">{title}</h3>
      <p className="text-periwinkle-gray-300 text-sm mb-4">{description}</p>
      <TechList tech={project.tech} />
      <ProjectLinks project={project} />
    </article>
  );
}
