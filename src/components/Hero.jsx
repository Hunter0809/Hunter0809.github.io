import React, { lazy, Suspense, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "../css/Hero.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaWeixin } from "react-icons/fa6";
import { FaGoogleScholar } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { RiInstagramFill } from "react-icons/ri";
import { TbBrandOpenai } from "react-icons/tb";
import { Camera, GraduationCap, Sparkles, X } from "lucide-react";
import ZoomImage from "./ZoomImage";
import { useModalDialog } from "../hooks/useModalDialog";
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

function WeChatQrDialog({ src, onClose }) {
  const dialog = useRef(null);
  useModalDialog(dialog);
  return createPortal(
    <dialog ref={dialog} className="image-dialog wechat-card-dialog" aria-label="WeChat contact QR code"
      aria-describedby="wechat-contact-instructions"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="wechat-card-panel">
        <img src={src} alt="WeChat contact QR code" />
        <p id="wechat-contact-instructions">Scan this QR code in WeChat to add me.</p>
      </section>
      <button type="button" aria-label="Close QR code" onClick={onClose}><X aria-hidden="true" /></button>
    </dialog>,
    document.body,
  );
}

export default function Hero() {
  const [preview, setPreview] = useState(null);
  const [wechatQr, setWechatQr] = useState(null);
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
          if (item.qrImage) {
            return <button type="button" key={item.label} aria-label={`${item.label} QR code`} title={item.label}
              aria-haspopup="dialog" className="icon-link contact-icon-button" onClick={() => setWechatQr(item.qrImage)}>
              {Icon && <Icon aria-hidden="true" />}
            </button>;
          }
          return <a key={item.label} aria-label={item.label} title={item.label} href={item.url}
            target={item.url.startsWith("https:") ? "_blank" : undefined}
            rel={item.url.startsWith("https:") ? "noreferrer" : undefined}
            className="icon-link">{Icon && <Icon aria-hidden="true" />}</a>;
        })}</div>
        <div className="small-text">Last updated: {import.meta.env.VITE_BUILD_DATE}</div>
      </div>
    </div>{preview && <Suspense fallback={null}><ResumePreview url={preview.url} name={preview.label} onClose={() => setPreview(null)} /></Suspense>}
    {wechatQr && <WeChatQrDialog src={wechatQr} onClose={() => setWechatQr(null)} />}</div>
  );
}
