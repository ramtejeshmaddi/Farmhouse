import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <Image
        src="/Images/house.webp"
        alt="Ram's Nature Nest farmhouse"
        fill
        priority
        sizes="100vw"
        className="hero-image"
      />
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="eyebrow">Stay close to nature</p>
        <h1>A quiet escape,<br />made for slowing down.</h1>
        <p className="hero-copy">
          Welcome to a warm farmhouse retreat with open skies, fresh air, and unhurried moments.
        </p>
        <a className="primary-button" href="#contact">Plan your stay</a>
      </div>
    </section>
  );
}
