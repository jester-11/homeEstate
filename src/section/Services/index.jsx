import "./style.css";
import service_1 from "../../assets/service_1.jpg";
import service_2 from "../../assets/service_2.jpg";
import service_3 from "../../assets/service_3.jpg";

const Services = () => {
  const serviceData = [
    {
      title: "Real Estate Done Right",
      desc: "Nervous about your property adventure? Don’t be. Whether you're getting ready to buy or sell your residence, looking at investment properties, or just curious about the markets, our team ensures you get the best experience possible!",
      img: service_1,
    },
    {
      title: "Commercial & Residential",
      desc: "Large or small, condo or mansion, we can find it and get at the price that's right. Fixer-uppers? Luxury? We can help with all of it! We live, work, and play in this community. Happy to help you find where to put you hard-earned dollars.",
      img: service_2,
    },
    {
      title: "Rely on Expertise",
      desc: "If you have questions about affordability, credit, and loan options, trust us to connect you with the right people to get the answers you need in a timely fashion. We make sure you feel confident and educated every step of the way.",
      img: service_3,
    },
  ];

  return (
    <section className="serviceSection">
      <h2>Our Services</h2>
      <div className="serviceWrapper">
        {serviceData.map((service, index) => (
          <div className="serviceCard" key={index}>
            <div className="imgWrapper">
              <img src={service.img} />
            </div>
            <div className="textWrapper">
              <h4>{service.title}</h4>
              <p>{service.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Services;
