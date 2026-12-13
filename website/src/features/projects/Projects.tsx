import { Section } from "@/components/ui/SectionHeading";
import { useContent } from "@/i18n/context";

import { MoreProjects } from "./MoreProjects";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  const { projects, ui } = useContent();

  return (
    <Section id="projects" title={ui.sections.projects.title} headline={ui.sections.projects.headline} intro={ui.sections.projects.intro}>
      <div className="grid gap-x-10 gap-y-12 lg:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <div className="mt-12">
        <MoreProjects />
      </div>
    </Section>
  );
}
