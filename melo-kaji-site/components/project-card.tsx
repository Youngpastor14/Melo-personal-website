import Link from "next/link";

type Props = {
  number: string;
  name: string;
  category: string;
  description: string;
  status: string;
  href: string;
  external?: boolean;
};

export function ProjectCard({ number, name, category, description, status, href, external = false }: Props) {
  const content = (
    <>
      <div className="project-card-top">
        <span className="project-number">{number}</span>
        <span className="project-status">{status}</span>
      </div>
      <div className="project-card-main">
        <p className="eyebrow">{category}</p>
        <h3>{name}<span className="blue-dot">.</span></h3>
        <p>{description}</p>
      </div>
      <div className="project-card-bottom">
        <span>{external ? "Visit live project" : "Explore project"}</span>
        <span className="arrow">↗</span>
      </div>
    </>
  );
  return external ? (
    <a className="project-card" href={href} target="_blank" rel="noreferrer">{content}</a>
  ) : (
    <Link className="project-card" href={href}>{content}</Link>
  );
}
