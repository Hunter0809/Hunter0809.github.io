import { useState } from "react";
import { Medal, Trophy } from "lucide-react";
import { isSectionVisible } from "../siteConfig";
import ZoomImage from "./ZoomImage";
import "../css/AcademicBackground.css";

export default function Honors({ section, id, title }) {
  const [year, setYear] = useState("All");
  if (!isSectionVisible(section)) return null;
  const years = [...new Set(section.items.map(item => item.year))].sort().reverse();
  const Emblem = id === "awards" ? Trophy : Medal;
  return (
    <section className="academic-section" id={id} aria-labelledby={id + "-heading"}>
      <div className="honors-heading">
        <h2 className="card-title" id={id + "-heading"}>{title}</h2>
        <div className="honors-filter" role="group" aria-label={title + " by year"}>
          {["All", ...years].map(value => (
            <button type="button" aria-pressed={value === year} key={value}
              onClick={() => setYear(value)}>{value}</button>
          ))}
        </div>
      </div>
      <ul className="academic-list awards-list">
        {section.items.map((item, index) => {
          if (year !== "All" && item.year !== year) return null;
          return <li className="academic-item" key={index}>
            {item.image
              ? <ZoomImage className="honor-certificate" src={item.image} thumbnail={item.thumbnail} alt={item.title + " certificate"} loading="lazy" decoding="async" />
              : <span className="honor-emblem" aria-hidden="true"><Emblem /></span>}
            <div className="academic-details">
              <div className="academic-item-heading"><h3>{item.title}</h3></div>
              {item.organization && <p lang="zh-CN" className="academic-subtitle">{item.organization}</p>}
              {item.description && <p className="academic-description">{item.description}</p>}
            </div>
            <span className="award-year">{item.date || item.year}</span>
          </li>;
        })}
      </ul>
    </section>
  );
}
