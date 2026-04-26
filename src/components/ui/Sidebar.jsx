import { Carousel } from "antd";
import { data } from "../../assets/data/data";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const contentStyle = {
    height: "370px",
    position: "relative",
    overflow: "hidden",
  };

  const elementsCarousel = data.slice(0, 4).map((item) => ({
    title: `${item.brand} ${item.model}`,
    id: "/product-detail/" + item.id.toString(),
    description: `Color: ${item.details.color}`,
    buttonText: "Shop Now",
    fileName: item.fileName,
  }));

  return (
    <Carousel autoplay dots={false}>
      {elementsCarousel.map((item, index) => (
        <div key={index}>
          <div style={contentStyle} className="relative flex items-center">
            <img
              src={item.fileName}
              alt={item.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50"></div>

            <div className="relative z-10 px-8 text-white opacity-70 max-w-md">
              <h2 className="text-3xl font-bold">{item.title}</h2>
              <p className="text-lg mt-2">{item.description}</p>
              <Link to={item.id}>
                <button className="mt-4 px-6 py-2 bg-white hover:bg-gray-200 rounded-lg transition font-serif text-black">
                  {item.buttonText}
                </button>
              </Link>
            </div>
          </div>
        </div>
      ))}
    </Carousel>
  );
};

export default Sidebar;
