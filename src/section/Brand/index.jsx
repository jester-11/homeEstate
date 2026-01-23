import "./style.css";
import brand_1 from "../../assets/brand_1.png";
import brand_2 from "../../assets/brand_2.png";
import brand_3 from "../../assets/brand_3.jpg";
import brand_4 from "../../assets/brand_4.jpg";

const Brand = () => {
  const brandImages = [brand_1, brand_2, brand_3, brand_4];
  return (
    <section className="brandLogos">
      <div className="brandWrapper">
        {brandImages.map((img, index) => (
          <div className="imgWrapper" key={index}>
            <img src={img} alt="" key={index} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Brand;
