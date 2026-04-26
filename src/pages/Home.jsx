import Card from "../components/Cart/Card";
import { data } from "../assets/data/data";
import Sidebar from "../components/ui/Sidebar";
const Home = () => {
  return (
    <>
      <aside className="mt-1">
        <Sidebar />
      </aside>
      <section className="flex flex-col items-center justify-center mt-4 font-semibold">
        <h1>Welcome to Our Store</h1>
        <Card product={data} />
      </section>
    </>
  );
};

export default Home;
