import wanoluffy from "../assets/fruit.jpg";
import zoro from "../assets/zoro.jpg";
import sanji from "../assets/sanji.jpg";
import nami from "../assets/nami.jpg";
import chopper2 from "../assets/chopper2.jpg";
import brook from "../assets/brook.jpg";
import franky from "../assets/franky.jpg";
import jimbei from "../assets/jimbei.jpg";
import robin from "../assets/robin.jpg";
import usopp from "../assets/usopp.jpg";
import { useState } from "react";
import { Link } from "react-router-dom";
import usePointerTilt from "../hooks/usePointerTilt";

function Luffy() {
  const characters = [
    {
      id: 1,
      name: "Monkey D. Luffy",
      title: "Future Pirate King",
      description:
        "Captain of the Straw Hat Pirates with the power of the Gum-Gum Fruit.",
      image: wanoluffy,
      path: "#",
    },
    {
      id: 2,
      name: "Roronoa Zoro",
      title: "Swordsman",
      description:
        "Master of the Three-Sword Style and Luffy’s right-hand man.",
      image: zoro,
      path: "#",
    },
    {
      id: 3,
      name: "Nami",
      title: "Navigator",
      description:
        "Expert navigator with unmatched weather and map-reading skills.",
      image: nami,
      path: "#",
    },
    {
      id: 4,
      name: "Usopp",
      title: "Sniper",
      description: "Sharpshooter with incredible creativity and courage.",
      image: usopp,
      path: "#",
    },
    {
      id: 5,
      name: "Sanji",
      title: "Cook",
      description:
        "Black Leg Sanji, a master chef and powerful martial artist.",
      image: sanji,
      path: "#",
    },
    {
      id: 6,
      name: "Tony Tony Chopper",
      title: "Doctor",
      description:
        "A reindeer who ate the Human-Human Fruit and became a doctor.",
      image: chopper2,
      path: "/chopper",
    },
    {
      id: 7,
      name: "Nico Robin",
      title: "Archaeologist",
      description: "Only known survivor of Ohara, seeking the true history.",
      image: robin,
      path: "#",
    },
    {
      id: 8,
      name: "Franky",
      title: "Shipwright",
      description: "Cyborg shipwright who built the Thousand Sunny.",
      image: franky,
      path: "#",
    },
    {
      id: 9,
      name: "Brook",
      title: "Musician",
      description: "Living skeleton with soul powers and musical talent.",
      image: brook,
      path: "#",
    },
    {
      id: 10,
      name: "Jinbe",
      title: "Helmsman",
      description:
        "A fish-man karate master and former Warlord of the Sea, serving as the helmsman of the Straw Hat Pirates.",
      image: jimbei,
      path: "#",
    },
  ];
  const [search, setSearch] = useState("");
  const [data, setData] = useState(characters);

  usePointerTilt(".card, .home-btn", data.length);
  
  const handleSearch = () => {
    let tempData = characters.filter((data) => {
      return data.name.toLocaleLowerCase().includes(search.toLocaleLowerCase());
    });
    setData(tempData);
  };

  const handleValue = (e) => {
    setSearch(e.target.value);
  };

  return (
    <div className="characters-container">
      <h1
        data-reveal
        style={{
          textAlign: "center",
          fontFamily: "OnePiece",
        }}
      >
        Characters
      </h1>
      \
      <div className="luffy-card" data-reveal style={{ "--delay": "80ms" }}>
        <form className="search-container">
          <input
            type="text"
            id="search-bar"
            placeholder="Search characters here...."
            onChange={handleValue}
            value={search}
          />
          <a onClick={handleSearch}>
            <img
              className="search-icon"
              src="http://www.endlessicons.com/wp-content/uploads/2012/12/search-icon.png"
            />
          </a>
        </form>
      </div>
      <section className="cards">
        {data.map((char, index) => (
          <article
            key={char.id}
            className="card card--1"
            data-reveal
            style={{ "--delay": `${Math.min(index * 70, 420)}ms` }}
          >
            <div className="card__info-hover"></div>
            <div
              className="card__img"
              style={{
                backgroundImage: `url(${char.image})`,
                height: "260px",
                backgroundSize: "contain",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            ></div>
            <Link to={char.path} className="card_link">
              <div
                className="card__img--hover"
                style={{
                  backgroundImage: `url(${char.image})`,
                  height: "250px",
                  width: "100%",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }}
              ></div>
            </Link>
            <div className="card__info">
              <span className="card__category"> {char.name}</span>
              <h3 className="card__title">{char.title}</h3>
              {char.description}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default Luffy;
