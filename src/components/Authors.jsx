import { Fragment } from "react";

export default function Authors({ authors }) {
  return authors.map(({ text, strong }, index) => {
    const marker = text.match(/[†*]+$/)?.[0];
    const name = marker ? text.slice(0, -marker.length) : text;
    return <Fragment key={index}>
      {strong ? <strong>{name}</strong> : name}
      {marker && <sup>{marker}</sup>}
    </Fragment>;
  });
}
