import Image from "next/image";

const activities = [
  { title: "Farm Stay", image: "/Images/house.webp" },
  { title: "Garden Walk", image: "/Images/Peacocks.webp" },
  { title: "Campfire", image: "/Images/Firecamp.webp" },
  { title: "Organic Dining", image: "/Images/house.webp" },
  { title: "Bird Watching", image: "/Images/Peacocks.webp" },
  { title: "Nature Trails", image: "/Images/Peacocks.webp" },
  { title: "Family Time", image: "/Images/Firecamp.webp" },
  { title: "Relaxation", image: "/Images/house.webp" },
];

export default function Activities() {
  return (
    <section className="activities" id="activities" aria-labelledby="activities-heading">
      <p className="section-kicker">Make yourself at home</p>
      <h2 id="activities-heading">Experiences for every kind of stay</h2>
      <div className="service-grid">
        {activities.map((activity) => (
          <article className="service-card" key={activity.title}>
            <Image src={activity.image} alt="" fill sizes="(max-width: 500px) 42vw, 210px" />
            <div className="service-shade" />
            <h3>{activity.title}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}
