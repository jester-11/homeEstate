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
      link: "",
    },
    {
      name: "Instagram",
      icon: <FaInstagram />,
      link: "",
    },
    {
      name: "LinkendIn",
      icon: <FaLinkedin />,
      link: "",
    },
    {
      name: "Yelp",
      icon: <FaYelp />,
      link: "",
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
            href="https://www.instagram.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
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
