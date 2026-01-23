import "./style.css";
import ListingImg from "../../assets/listingBg.jpg";

const Listing = () => {
  const dropdownData = {
    firstForm: [
      {
        name: "Location",
        options: [
          "New York",
          "California",
          "Florida",
          "Texas",
          "Nevada",
          "Washington",
          "Ohio",
          "Michigan",
          "Illinois",
          "Georgia",
        ],
      },
      {
        name: "Type",
        options: ["House", "Condo", "Townhouse", "Apartment", "Land"],
      },
      {
        name: "Sort By",
        options: [
          "Newest",
          "Lowest",
          "Least Expensive to Most",
          "Most Expensive to Least",
          "Bedrooms (Low to High)",
          "Bedrooms (High to Low)",
          "Bathrooms (Low to High)",
          "Bathrooms (High to Low)",
        ],
      },
    ],
    secondForm: [
      {
        name: "Bedrooms",
        options: ["Any Numbers", "Studio", "1+", "2+", "3+", "4+", "5+", "6+"],
      },
      {
        name: "Bathrooms",
        options: ["Any Numbers", "1+", "2+", "3+", "4+", "5+", "6+"],
      },
    ],
  };
  return (
    <section className="listingSection">
      <div className="listingCard">
        <h2>Search Listings</h2>
        <div className="formWrapper">
          <div className="firstRow">
            {dropdownData.firstForm.map((formItem) => (
              <div className="dropdownWrapper" key={formItem.name}>
                <label htmlFor={formItem.name.toLowerCase()}>
                  {formItem.name}
                </label>
                <select
                  className="dropdown"
                  id={formItem.name.toLowerCase()}
                  defaultValue=""
                >
                  <option value="" disabled hidden></option>
                  {formItem.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
          <div className="secondRow">
            {dropdownData.secondForm.map((formItem, index) => (
              <div className="dropdownWrapper" key={index}>
                <label htmlFor={formItem.name.toLowerCase()}>
                  {formItem.name}
                </label>
                <select
                  className="dropdown"
                  id={formItem.name.toLowerCase()}
                  defaultValue=""
                  required
                >
                  <option value="" disabled hidden></option>
                  {formItem.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            ))}
            <div className="priceWrapper">
              <label htmlFor="minPrice">Min Price</label>
              <input type="text" id="minPrice" className="price" required />
            </div>
            <div className="priceWrapper">
              <label htmlFor="maxPrice">Max Price</label>
              <input type="text" id="maxPrice" className="price" required />
            </div>
            <button className="searchBtn" disabled>
              Search Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Listing;
