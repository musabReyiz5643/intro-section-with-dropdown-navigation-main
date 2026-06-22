import "./App.css";
import NavigationNavbar from "./components/NavigationNavbar";
import MiddleSide from "./components/MiddleSide";
import MobileNavbar from "./components/MobileNavbar";
import { useEffect, useState } from "react";

import { ImageObject } from "./database/TextDataBase";
import Footer from "./components/Footer";

function App() {
  const [active, setActive] = useState(false);

  const [miniNavbar, setMiniNavbar] = useState({
    Features: false,
    Company: false,
  });

  useEffect(() => {
    console.log(miniNavbar);
  }, [miniNavbar]);

  const FeatureArr = [
    { picture: ImageObject.IconTodoIMG, content: "Todo List" },
    { picture: ImageObject.IconCalenderIMG, content: "Calendar" },
    { picture: ImageObject.IconRemindersIMG, content: "Reminders" },
    { picture: ImageObject.IconPlanningIMG, content: "Planning" },
  ];

  const CompanyArr = [
    { picture: "".IconTodoIMG, content: "History" },
    { picture: "".IconCalenderIMG, content: "OurTeam" },
    { picture: "".IconRemindersIMG, content: "Blog" },
  ];

  return (
    <>
      <div className="w-full min-h-screen relative">
        <div
          className={`absolute lg:hidden ${active ? "block" : "hidden"} min-w-screen min-h-screen bg-[rgba(0,0,0,0.5)] z-10`}
        ></div>
        <MobileNavbar
          active={active}
          setActive={setActive}
          miniNavbar={miniNavbar}
          setMiniNavbar={setMiniNavbar}
          FeatureArr={FeatureArr}
          CompanyArr={CompanyArr}
        />
        <div className="w-auto h-auto mb-10 relative xl:h-full xl:w-full">
          <NavigationNavbar
            active={active}
            setActive={setActive}
            miniNavbar={miniNavbar}
            setMiniNavbar={setMiniNavbar}
            FeatureArr={FeatureArr}
            CompanyArr={CompanyArr}
          />
          <MiddleSide />
        </div>
		<Footer />
      </div>
    </>
  );
}

export default App;
