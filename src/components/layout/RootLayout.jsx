import { Outlet } from "react-router-dom";
import Navbar from "../ui/Navbar";
import Footer from "../ui/Footer";
import Scroll from "../../pages/Scroll";

export const RootLayout = () => {
  return (
    <div className="min-h-screen flex flex-col ">
      <Scroll />
      <header className="sticky top-0 z-10">
        <Navbar />
      </header>
      <main className="flex-1 px-3">
        <Outlet />
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
};
