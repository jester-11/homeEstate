import Info1 from "../../assets/info1.jpg";
import Info2 from "../../assets/info2.jpg";
import Info3 from "../../assets/info3.jpg";
import "./style.css";

const Info = () => {
  const infoData = [
    {
      image: Info1,
      title: "Top Residential Sales Last 5 Years",
      desc: " We helped nearly 90 clients in 2021, and closed 28.5 million in sales! \nOur team, works hard everyday to grow and learn, so that we may continue to excel in our market. Our clients desrve our best, & we want to make sure our best is better every year.",
      layoutSwap: false,
    },
    {
      image: Info2,
      title: "Don't Just List it...",
      desc: "Get it SOLD! We exhaust every avenue to ensure our listings are at the fingertips of every possible buyer, getting you top dollar for your home.",
      layoutSwap: true,
    },
    {
      image: Info3,
      title: "Guide to Buyers",
      desc: " Nobody knows the market like we do. Enjoy having a pro at your service. Market analysis, upgrades lists, contractors on speed dial, & more!",
      layoutSwap: false,
    },
  ];
  return (
    <section className="infoSection">
      <h2>GET IT SOLD</h2>
      <div className="infoCardWrapper">
        {infoData.map((info, index) => (
          <div
            className={`infoCard ${info.layoutSwap ? "swap" : ""}`}
            key={index}
          >
            <div className="imageWrapper">
              <img src={info.image} alt={info.title} />
            </div>
            <div className="textWrapper">
              <h4>{info.title}</h4>
              <p>{info.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Info;
