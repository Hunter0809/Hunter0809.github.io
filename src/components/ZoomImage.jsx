import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useModalDialog } from "../hooks/useModalDialog";
import "../css/ZoomImage.css";

function ImageDialog({ src, alt, close }) {
  const dialog = useRef(null);
  useModalDialog(dialog);
  return createPortal(
    <dialog ref={dialog} className="image-dialog" aria-label={alt} onCancel={close}
      onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <button type="button" aria-label="Close image" onClick={close}><X /></button>
      <img src={src} alt={alt} />
    </dialog>,
    document.body,
  );
}

export default function ZoomImage({ src, thumbnail, alt, className, ...props }) {
  const [open, setOpen] = useState(false);
  return <>
    <button type="button" className={`zoom-image ${className}`} aria-label={`Enlarge ${alt}`}
      aria-haspopup="dialog" onClick={() => setOpen(true)}>
      <img src={thumbnail || src} alt={alt} {...props} />
    </button>
    {open && <ImageDialog src={src} alt={alt} close={() => setOpen(false)} />}
  </>;
}
