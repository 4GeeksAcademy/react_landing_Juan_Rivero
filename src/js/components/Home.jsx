import React from "react";
import Navbar from "./Navbar";
import Jumbotron from "./Jumbotron";
import Card from "./Card";
import Footer from "./Footer";


const Home = () => {
  const cards = [
    { title: "Card title", text: "Texto 1", buttonLabel: "Find Out More!", buttonUrl: "#", imageUrl: "https://picsum.photos/500/325?random=1" },
    { title: "Card title", text: "Texto 2", buttonLabel: "Find Out More!", buttonUrl: "#", imageUrl: "https://picsum.photos/500/325?random=2" },
    { title: "Card title", text: "Texto 3", buttonLabel: "Find Out More!", buttonUrl: "#", imageUrl: "https://picsum.photos/500/325?random=3" },
    { title: "Card title", text: "Texto 4", buttonLabel: "Find Out More!", buttonUrl: "#", imageUrl: "https://picsum.photos/500/325?random=4" },
  ];

  return (
    <>
      <Navbar />

      <main className="container py-4">
        <Jumbotron />

        <section className="row g-4">
          {cards.map((card, index) => (
            <div className="col-12 col-sm-6 col-lg-3" key={index}>
              <Card
                title={card.title}
                text={card.text}
                buttonLabel={card.buttonLabel}
                buttonUrl={card.buttonUrl}
                imageUrl={card.imageUrl}
              />
            </div>
          ))}
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Home;
