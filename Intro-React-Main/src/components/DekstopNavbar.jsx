import { useEffect } from "react";
import { ContentTextArray, ImageObject } from "../database/TextDataBase";

const DropDownNavbar = ({ FeatureArr, CompanyArr, ChangeVariable }) => {
  return (
    <>
      <div
        className={`absolute top-10 w-48 ${ChangeVariable ? "right-0" : "left-0"} h-auto p-5 bg-white rounded-2xl`}
        style={{ boxShadow: "5px 5px 50px rgb(84,84,84)" }}
      >
        <ul className="flex gap-3 flex-col">
          {ChangeVariable
            ? FeatureArr.map((element, index) => {
                return (
                  <li
                    key={index}
                    className="flex items-center gap-5 Animation-Basic-Class  hover:text-black cursor"
                  >
                    <img src={element.picture} alt="" />
                    <a href="#" className="">
                      {element.content}
                    </a>
                  </li>
                );
              })
            : CompanyArr.map((element, index) => {
                return (
                  <li
                    key={index}
                    className="flex items-center gap-5 Animation-Basic-Class  hover:text-black cursor"
                  >
                    <img src={element.picture} alt="" />
                    <a href="#" className="">
                      {element.content}
                    </a>
                  </li>
                );
              })}
        </ul>
      </div>
    </>
  );
};

const DekstopNavbar = ({
  active,
  miniNavbar,
  setMiniNavbar,
  FeatureArr,
  CompanyArr,
}) => {
  const firstPart = ContentTextArray[0].filter((element, index) => index <= 3);

  return (
    <>
      <div className="hidden lg:block w-auto h-auto">
        <ul className="flex items-center justify-center w-auto h-auto  gap-10 ml-[50%]">
          {firstPart.map((element, index) => {
            if (index < 2) {
              return index == 0 ? (
                <li
                  key={index}
                  className="flex items-center gap-2 Family-Epilogue-500 text-gray-500 text-md Animation-Basic-Class relative"
                  onClick={() => {
                    setMiniNavbar((prev) => ({
                      Features: !prev.Features,
                      Company: false,
                    }));
                  }}
                >
                  <a href="#" className="hover:text-black ">
                    {element}
                  </a>
                  <img
                    src={
                      miniNavbar.Features
                        ? ImageObject.IconArrowUpIMG
                        : ImageObject.IconArrowDownIMG
                    }
                    alt=""
                  />
                  {miniNavbar.Features && (
                    <DropDownNavbar
                      FeatureArr={FeatureArr}
                      CompanyArr={CompanyArr}
                      ChangeVariable={true}
                    />
                  )}
                </li>
              ) : (
                <li
                  key={index}
                  className="flex items-center gap-2 Family-Epilogue-500 text-gray-500 text-md  transition-all duration-150 ease-in-out relative"
                  onClick={() => {
                    setMiniNavbar((prev) => ({
                      Features: false,
                      Company: !prev.Company,
                    }));
                  }}
                >
                  <a href="#" className="hover:text-black">
                    {element}
                  </a>
                  <img
                    src={
                      miniNavbar.Company
                        ? ImageObject.IconArrowUpIMG
                        : ImageObject.IconArrowDownIMG
                    }
                    alt=""
                  />
                  {miniNavbar.Company && (
                    <DropDownNavbar
                      FeatureArr={FeatureArr}
                      CompanyArr={CompanyArr}
                      ChangeVariable={false}
                    />
                  )}
                </li>
              );
            } else if (index >= 2) {
              return (
                <li
                  key={index}
                  className="Family-Epilogue-500 text-gray-500 text-md hover:text-black transition-all duration-150 ease-in-out"
                >
                  <a href="#">{element}</a>
                </li>
              );
            }
          })}
        </ul>
      </div>
    </>
  );
};

export default DekstopNavbar;
