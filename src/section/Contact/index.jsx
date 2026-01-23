import "./style.css";
import { IoLogoWhatsapp } from "react-icons/io";

const Contact = () => {
  return (
    <section className="contactSection">
      <h2>Call Or Visit</h2>

      <div className="inputSection">
        <div className="leftSection">
          <span className="formTitle">Send Message</span>

          <form className="form">
            <div className="inputGroup">
              <input type="text" placeholder="Name" required />
            </div>

            <div className="inputGroup">
              <input type="email" placeholder="Email*" required />
            </div>

            <div className="inputGroup">
              <textarea placeholder="Message" rows={5}></textarea>
            </div>

            <button type="submit">SEND</button>
          </form>
          <p className="privacyNote">
            This site is protected by reCAPTCHA and the Google Privacy Policy
            and Terms of Service apply.
          </p>
        </div>

        <div className="rightSection">
          <a
            href="https://www.instagram.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="whatsapp"
          >
            <IoLogoWhatsapp /> <span>Message us on WhatsApp</span>
          </a>
          <div className="textWrapper">
            <h4>Marci Metzger - THE RIDGE REALTY GROUP</h4>
            <span>
              3190 HW-160, Suite F, Pahrump, Nevada 89048, United States
            </span>
            <p>(206) 919-6886</p>
            <span className="officeHours">Office Hours</span>
            <p>Open daily 8:00 am - 7:00 pm</p>
            <p>
              Appointments outside office hours available upon request. Just
              call!
            </p>
          </div>
        </div>
      </div>
      <div className="mapWrapper">
        <iframe
          title="Location: 3190 NV-160 Suite F, Pahrump, NV 89048"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3220.5!2d-115.95744!3d36.18425!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c6398c31855555%3A0xca2c250302350734!2s3190%20NV-160%20Suite%20F%2C%20Pahrump%2C%20NV%2089048%2C%20USA!5e0!3m2!1sen!2sus!4v1730000000000!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </section>
  );
};

export default Contact;
