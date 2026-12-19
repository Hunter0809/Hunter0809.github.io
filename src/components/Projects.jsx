import React, { useRef, useState } from "react";
import "../css/Projects.css";
import { ScanEye, Smartphone } from "lucide-react";
import { BsStars } from "react-icons/bs";
import { FaGithub } from "react-icons/fa";
import { SiHuggingface } from "react-icons/si";
import { TbPhotoSearch } from "react-icons/tb";
import ZoomImage from "./ZoomImage";
import useNearViewport from "../hooks/useNearViewport";

const actionDetails = {
  app: { label: "Live Site", Icon: Smartphone },
  github: { label: "GitHub", Icon: FaGithub },
  demo: { label: "Demo", Icon: SiHuggingface },
};

const metaIcons = {
  XR: BsStars,
  "AI Education": BsStars,
  "Creative AI": BsStars,
  "Spatial Intelligence": ScanEye,
  "Model Compression": TbPhotoSearch,
  "Intelligent Transportation": ScanEye,
  "Object Recommendation": TbPhotoSearch,
  "AI SEARCH": TbPhotoSearch,
};

function ProjectMedia({ project }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playVideo = () => {
    if (!videoRef.current) return;
    videoRef.current.play().catch(() => setIsPlaying(false));
  };

  const resetVideo = () => {
    if (!videoRef.current) return;
    videoRef.current.pause();
    videoRef.current.currentTime = 0;
    setIsPlaying(false);
  };

  if (project.video) {
    return (
      <div className={`project-video-shell ${isPlaying ? "is-playing" : ""}`}
        onMouseEnter={playVideo} onMouseLeave={resetVideo} onFocus={playVideo} onBlur={resetVideo}>
        <video ref={videoRef} className="project-media" src={project.video} muted loop playsInline
          preload="none" onPlaying={() => setIsPlaying(true)} aria-label={`${project.title} preview`} />
        <img className="project-video-poster" src={project.image} alt={`${project.title} preview`} loading="lazy" decoding="async" />
      </div>
    );
  }

  return <ZoomImage className="project-media" src={project.image} alt={`${project.title} preview`} loading="lazy" decoding="async" />;
}

function ProjectMediaFrame({ project }) {
  const [ref, visible] = useNearViewport();
  return (
    <div className="project-media-frame" ref={ref}>
      {visible && <>
        <img className="project-media-backdrop" src={project.image} alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <ProjectMedia project={project} />
      </>}
    </div>
  );
}

function ProjectAction({ project }) {
  const { label, Icon } = actionDetails[project.action];
  const content = <><Icon size={14} aria-hidden="true" /><span>{label}</span></>;

  if (!project.link) {
    return <span className="project-link is-disabled" aria-disabled="true">{content}</span>;
  }

  return <a className="project-link" href={project.link} target="_blank" rel="noreferrer">{content}</a>;
}

function ProjectMeta({ meta }) {
  const Icon = metaIcons[meta];

  return (
    <span className="project-meta">
      {Icon && <Icon aria-hidden="true" />}
      <span>{meta}</span>
    </span>
  );
}

export default function Projects({ items, id, title }) {
  if (!items.length) return null;
  return (
    <section className="card projects-section" id={id}>
      <div className="card-title">{title}</div>
      <div className="project-grid">
        {items.map((project) => (
          <article className="project-card" key={project.title}>
            <ProjectMediaFrame project={project} />
            <div className="project-body">
              <ProjectMeta meta={project.meta} />
              <h3>{project.title}</h3>
              <p>{project.text}</p>
              {project.note && <div className="project-note">{project.note}</div>}
              {project.details?.length > 0 && <details className="project-details">
                <summary>Details</summary>
                {project.details.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
              </details>}
              <div className="project-actions">
                {project.action && <ProjectAction project={project} />}
                {project.repo && <ProjectAction project={{ action: "github", link: project.repo }} />}
              </div>
            </div>
          </article>
        ))}
      </div>

    </section>
  );
}
