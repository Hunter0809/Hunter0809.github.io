import React, { lazy, Suspense, useState } from "react";
import "../css/Hero.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaWeixin } from "react-icons/fa6";
import { FaGoogleScholar } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { RiInstagramFill } from "react-icons/ri";
import { TbBrandOpenai } from "react-icons/tb";
import { Camera, GraduationCap, Sparkles } from "lucide-react";
import ZoomImage from "./ZoomImage";
import { hero } from "../siteConfig";
import { loadPdfDocument } from "../utils/loadPdfDocument";
import { preloadPdfAsset } from "../utils/pdfBytesCache";
const loadResumePreview = () => import("./ResumePreview");
const ResumePreview = lazy(loadResumePreview);

function warmPdfModule() {
  void loadResumePreview();
  void loadPdfDocument().catch(() => {});
}

function warmPdfReader(url) {
  warmPdfModule();
  void preloadPdfAsset(url);
}

const descriptionIcons = {
  openai: TbBrandOpenai,
  sparkles: Sparkles,
  camera: Camera,
  school: GraduationCap,
};

const socialIcons = {
  email: MdEmail,
  github: FaGithub,
  scholar: FaGoogleScholar,
  linkedin: FaLinkedin,
  wechat: FaWeixin,
  instagram: RiInstagramFill,
};

export default function Hero() {
  const [preview, setPreview] = useState(null);
  return (
    <div className="hero-grid"><div className="hero-left">
      <ZoomImage src={hero.profileImage} alt={hero.name} className="profile-pic" draggable={false} fetchPriority="high" />
      <div className="hero-meta">
        <div className="meta-name">{hero.name}</div><div>{hero.title}</div>
        <div className="meta-description">
          {hero.descriptions.map((item) => {
            const Icon = descriptionIcons[item.icon];
            return <div className="meta-description-row" key={item.text}>{Icon && <Icon aria-hidden="true" />}<span>{item.text}</span></div>;
          })}
        </div>
        <div className="meta-link">
          {hero.primaryLinks.map((link) => <a className="meta-linkitem" href={link.url} download={link.download} target={link.download ? undefined : "_blank"} rel="noreferrer" key={link.label}
            aria-haspopup={link.preview === "pdf" ? "dialog" : undefined}
            onPointerEnter={() => { if (link.preview === "pdf") warmPdfReader(link.url); }}
            onPointerDown={() => { if (link.preview === "pdf") warmPdfModule(); }}
            onFocus={() => { if (link.preview === "pdf") warmPdfReader(link.url); }}
            onClick={event => { if (link.preview === "pdf" && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) { event.preventDefault(); setPreview(link); } }}>{link.label}</a>)}
        </div>
        <div className="contact-small">{hero.socialLinks.map((item) => {
          const Icon = socialIcons[item.icon];
          const label = item.handle ? `${item.label}: ${item.handle}` : item.label;
          const content = <>{Icon && <Icon aria-hidden="true" />}{item.handle && <span className="contact-handle">{item.handle}</span>}</>;
          return item.url
            ? <a key={item.label} aria-label={label} title={label} href={item.url} target="_blank" rel="noreferrer" className="icon-link">{content}</a>
            : <span key={item.label} aria-label={label} title={label} className="icon-link contact-id">{content}</span>;
        })}</div>
        <div className="small-text">Last updated: {import.meta.env.VITE_BUILD_DATE}</div>
      </div>
    </div>{preview && <Suspense fallback={null}><ResumePreview url={preview.url} name={preview.label} onClose={() => setPreview(null)} /></Suspense>}</div>
  );
}
