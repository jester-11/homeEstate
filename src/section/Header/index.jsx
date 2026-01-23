import { useState, useEffect, useRef } from "react";
import "./style.css";
import brandName from "../../assets/brandName.png";
import { RxHamburgerMenu } from "react-icons/rx";
import { AiOutlineClose } from "react-icons/ai";

const Header = () => {
  const [isNavVisible, setIsNavVisible] = useState(false);
  const navRef = useRef(null);
  const buttonRef = useRef(null);

  const navClick = () => {
    setIsNavVisible((prev) => !prev);
  };

  const closeNav = () => {
    setIsNavVisible(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        navRef.current &&
        !navRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsNavVisible(false);
      }
    };

    if (isNavVisible) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isNavVisible]);

  return (
    <header className="headerSection">
      <div className="brandName">
        <img
          src={brandName}
          alt="Brand Name"
          style={{ maxWidth: "100%", maxHeight: "100%" }}
        />
      </div>

      <button
        ref={buttonRef}
        className="menuButton"
        onClick={navClick}
        aria-label="Toggle navigation"
      >
        {isNavVisible ? <AiOutlineClose /> : <RxHamburgerMenu />}
      </button>

      <nav
        className={`navContainer ${isNavVisible ? "visible" : ""}`}
        ref={navRef}
      >
        <ul>
          <li>
            <a href="#home" className="active" onClick={closeNav}>
              Home
            </a>
          </li>
          <li>
            <a href="#about" onClick={closeNav}>
              About
            </a>
          </li>
          <li>
            <a href="#services" onClick={closeNav}>
              Services
            </a>
          </li>
          <li>
            <a href="#contact" onClick={closeNav}>
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
