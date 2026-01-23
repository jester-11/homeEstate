import "./style.css";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaYelp } from "react-icons/fa";
import { BiSolidUpArrow } from "react-icons/bi";

const Footer = () => {
  const socialLink = [
    {
      name: "Facebook",
      icon: <FaFacebook />,
      link: "https://www.facebook.com/",
    },
    {
      name: "Instagram",
      icon: <FaInstagram />,
      link: "https://www.instagram.com/",
    },
    {
      name: "LinkendIn",
      icon: <FaLinkedin />,
      link: "https://www.linkedin.com",
    },
    {
      name: "Yelp",
      icon: <FaYelp />,
      link: "http://yelp.com/",
    },
  ];
  return (
    <footer className="footerSection">
      <span className="arrow">
        <BiSolidUpArrow />
      </span>
      <div className="socials">
        {socialLink.map((social, index) => (
          <a
            href={social.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            key={index}
          >
            {social.icon}
          </a>
        ))}
      </div>
      <span className="copyright">
        Copyright © 2023 Marci METZGER Homes - All Rights Reserved
      </span>
    </footer>
  );
};
export default Footer;
