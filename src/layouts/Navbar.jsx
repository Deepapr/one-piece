import { useEffect, useState } from "react";
import logo from "../assets/logonew.png";
import luffy from "../assets/wanoluffy.jpg";
import zoro from "../assets/zoro.jpg";
import sanji from "../assets/sanji.jpg";
import nami from "../assets/nami.jpg";
import chopper from "../assets/chopper.jpg";

const slides = [
  {
    title: "Monkey D. Luffy",
    content: "Future Pirate King",
    img: luffy,
  },
  {
    title: "Roronoa Zoro",
    content: "World's Greatest Swordsman",
    img: zoro,
  },
  {
    title: "Nami",
    content: "Navigator of the Straw Hats",
    img: nami,
  },
  {
    title: "Sanji",
    content: "The Black Leg",
    img: sanji,
  },
  {
    title: "Tony Tony Chopper",
    content: "Cotton Candy Love",
    img: chopper,
  },
];

function Navbar() {
  const [content, setContent] = useState(
    "Monkey D. Luffy is the captain of the Straw Hat Pirates. His dream is to become the King of the Pirates by finding the legendary One Piece treasure"
  );
  const [title, setTitle] = useState("Monkey D. Luffy");
  const [img, setImg] = useState(luffy);

  useEffect(() => {
    const timer = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * slides.length);

      setTitle(slides[randomIndex].title);
      setContent(slides[randomIndex].content);
      setImg(slides[randomIndex].img);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="topnav">
      <div className="logo">
        <img
          style={{ width: "100px", height: "100px", top: "-20px" }}
          src={logo}
          alt="One Piece Logo"
        />
      </div>

      <div className="nav-links">
        <a href="#">Luffy</a>
        <a href="#">Zoro</a>
        <a href="#">Nami</a>
        <a href="#">Sanji</a>
        <a href="#">Chopper</a>
      </div>

      <div className="img-card" data-reveal>
        <img src={img} alt={title} className="img-card__img" />

        <div className="img-card__content">
          <h3>{title}</h3>
          <p>{content}</p>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
