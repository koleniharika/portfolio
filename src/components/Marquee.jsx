import { marqueeItems } from "../data/marqueeData";

const doubled = [...marqueeItems, ...marqueeItems];

export default function Marquee() {
  return (
    <div className="marquee-wrap">
      <div className="marquee">
        {doubled.map((item, i) => (
          <span key={i}>{item}</span>
        )).reduce((acc, el, i) => {
          acc.push(el);
          acc.push(<span key={`dot-${i}`} className="dot">●</span>);
          return acc;
        }, [])}
      </div>
    </div>
  );
}
