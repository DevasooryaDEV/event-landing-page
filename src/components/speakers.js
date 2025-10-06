function Speakers() {
  const speakers = [
    { name: "Alex Johnson", bio: "AI Researcher", image: "speaker1.jpg" },
    { name: "Maria Lee", bio: "Software Architect", image: "speaker2.jpg" }
  ];

  return (
    <section id="speakers">
      <h2>Speakers</h2>
      <div className="speaker-list">
        {speakers.map((sp, i) => (
          <div key={i} className="speaker-card">
            <img src={sp.image} alt={sp.name} />
            <h3>{sp.name}</h3>
            <p>{sp.bio}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Speakers;