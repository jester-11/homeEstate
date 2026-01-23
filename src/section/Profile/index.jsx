import "./style.css";
import profile from "../../assets/profile.jpg";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaYelp } from "react-icons/fa";

const Profile = () => {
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
    <section className="profileSection">
      <div className="profileWrapper">
        <div className="rightSection">
          <div className="imgWrapper">
            <img src={profile} alt="Profile" />
          </div>
          <div className="info">
            <h4>MARCI METZGER</h4>
            <span>REALTOR FOR NEARLY 3 DECADES!</span>
            <p>206-919-6886</p>
          </div>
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
        </div>
        <div className="leftSection">
          <h2>About me</h2>
          <p>
            Marci was a REALTOR, then licensed Broker, in Washington State. Now,
            she is enjoying the sunshine, and helping clients in Southern
            Nevada. Having helped buyers and sellers in many markets since 1995,
            she is a wealth of knowledge.
          </p>
          <button>Call Now</button>
        </div>
      </div>
    </section>
  );
};
export default Profile;
