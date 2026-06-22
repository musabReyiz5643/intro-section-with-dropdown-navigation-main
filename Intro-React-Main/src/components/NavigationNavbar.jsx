import { ImageObject, ContentTextArray } from "../database/TextDataBase";

import DekstopNavbar from "./DekstopNavbar";

const NavigationNavbar = ({
  setActive,
  active,
  miniNavbar,
  setMiniNavbar,
  FeatureArr,
  CompanyArr,
}) => {
  const secondPart = ContentTextArray[0].filter((element, index) => index >= 4);

  return (
    <>
      <div className="w-full h-auto p-5  flex items-center justify-between xl:p-10">
        <div className="w-auto h-auto lg:flex lg:items-center lg:justify-center">
          <img src={ImageObject.LogoIMG} alt="" />
          <DekstopNavbar
            active={active}
            miniNavbar={miniNavbar}
            setMiniNavbar={setMiniNavbar}
            FeatureArr={FeatureArr}
            CompanyArr={CompanyArr}
          />
        </div>
        <div className="w-auto h-auto " onClick={() => setActive(true)}>
          <img src={ImageObject.IconMenuIMG} alt="" className="lg:hidden" />
          <ul className="hidden lg:flex gap-5">
            {secondPart.map((element, index) => {
              return (
                <button
                  key={index}
                  className={`Family-Epilogue-500 ${index + 1 == 2 ? "border-2 border-gray-500 px-5 py-2  rounded-2xl" : ""} text-gray-500    w-full hover:text-black cursor-pointer hover:border-black`}
                >
                  {element}
                </button>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
};

export default NavigationNavbar;
