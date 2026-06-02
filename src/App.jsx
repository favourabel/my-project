import { useState } from "react";
import headerDesktop from "./assets/image-header-desktop.jpg";
import headerMobile from "./assets/image-header-desktop.jpg";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div
      className="flex justify-center mt-10 w-full rounded-[20px]"
      style={{ backgroundColor: "hsl(233, 47%, 7%)" }}
    >
      <div className="rounded-[20px] flex flex-col-reverse md:flex-row justify-center">

        {/* Text Section */}
        <div
          className="rounded-[10px] h-[410px]"
          style={{ backgroundColor: "hsl(244, 37%, 16%)" }}
        >
          <h1 className="text-[33px] text-white pt-[30px] pl-[55px]">
            Get <span className="text-purple-500">insights</span> that help
            <br />
            your business grow
          </h1>

          <p className="text-white mt-[30px] text-center md:text-left text-[16px] pl-[50px] pr-[60px]">
            Discover the benefits of data analytics and make
            <br />
            better decisions regarding revenue, customer
            <br />
            experience and overall efficiency.
          </p>

          <div className="flex flex-col md:flex-row pt-[30px] text-white text-[15px] font-bold pl-[35px] gap-[50px]">
            <div>
              <p className="ml-[10px]">10k+</p>
              <p>COMPANIES</p>
            </div>

            <div>
              <p className="ml-[10px]">314</p>
              <p>TEMPLATES</p>
            </div>

            <div>
              <p className="ml-[10px]">12m+</p>
              <p>QUERIES</p>
            </div>
          </div>
        </div>

        {/* Image Section */}
        <div className="relative">
          <img
            src={headerDesktop}
            className="hidden md:block w-[92%]"
            alt="desktop"
          />

          <img
            src={headerMobile}
            className="md:hidden"
            alt="mobile"
          />

          <div className="h-[55%] md:hidden absolute inset-0 bg-[#aa5cdb] opacity-40"></div>
        </div>

      </div>
    </div>
  );
}

export default App;
