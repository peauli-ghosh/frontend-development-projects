import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return <section className="hero">
    <div className="hero-frame">
      <div className="hero-copy">
        <span className="eyebrow">THE ART OF EVERYDAY OBJECTS</span>
        <h1>Objects with<br/><em>a sense of history.</em></h1>
        <p>A considered collection for the curious home. Timeless forms, thoughtful details, and pieces chosen to be kept.</p>
        <Link to="/#collection" className="gold-button">Explore the collection <ArrowUpRight size={15}/></Link>
        <span className="hero-footnote">CURATED GOODS · EST. MMXXIV</span>
      </div>
      <div className="hero-art" aria-label="Classical sculpture inspired still life">
        <div className="art-halo"/>
        <div className="art-image"/>
        <div className="art-caption"><span>01 / OBJECT STUDY</span><strong>Form &amp; permanence</strong></div>
      </div>
      <div className="hero-side-note">A MODERN CABINET OF CURIOSITIES</div>
    </div>
  </section>;
}
