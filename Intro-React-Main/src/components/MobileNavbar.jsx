import { useEffect } from "react";
import { ImageObject, ContentTextArray } from "../database/TextDataBase";

const MiniNavbarComponent = ({
  Title,
  PicturesArray,
  miniNavbar,
  setMiniNavbar,
}) => {
  const Picture = PicturesArray.map((element) => element.picture);

  return (
    <>
      <div
        className="flex flex-row h-auto items-center justify-start gap-2 "
        onClick={() => {
          if (Title == "Features") {
            setMiniNavbar((prev) => ({
              Company: false,
              Features: !prev.Features,
            }));
          } else {
            setMiniNavbar((prev) => ({
              Features: false,
              Company: !prev.Company,
            }));
          }
        }}
      >
        <h3 className="Family-Epilogue-500  text-xl text-gray-500 active:text-black">
          {Title}
        </h3>
        <img
          src={
            Title === "Features" && !miniNavbar.Features
              ? ImageObject.IconArrowDownIMG
              : Title === "Company" && !miniNavbar.Company
                ? ImageObject.IconArrowDownIMG
                : ImageObject.IconArrowUpIMG
          }
          alt=""
          className="w-3"
        />
      </div>
      <ul
        className={`flex flex-col ${Picture === "" ? "" : "ml-5"} gap-5 ${Title === "Features" && !miniNavbar.Features ? "hidden" : Title === "Company" && !miniNavbar.Company ? "hidden" : ""}`}
      >
        {PicturesArray.map((element, index) => {
          return (
            <li
              key={index}
              className="flex flex-row gap-5 text-xl  justify-start items-center Family-Epilogue-500 text-gray-500"
            >
              {Picture[0] !== undefined ? (
                <img
                  src={element.picture}
                  alt=""
                  className="relative -top-0.5 w-5"
                />
              ) : (
                ""
              )}

              {element.content}
            </li>
          );
        })}
      </ul>
    </>
  );
};

const MobileNavbar = ({
  active,
  setActive,
  miniNavbar,
  setMiniNavbar,
  FeatureArr,
  CompanyArr,
}) => {
  const SingulerArr = ["Careers", "About", "Login", "Register"];

  return (
    <>
      {active && (
        <div className="w-[70%] right-0 p-5  fixed h-full bg-white lg:hidden z-20">
          <div className="w-full h-auto flex items-center justify-end">
            <img
              src={ImageObject.IconCloseMenuIMG}
              alt=""
              onClick={() => setActive(false)}
            />
          </div>
          <div className="w-full h-auto mt-10 flex flex-col gap-10">
            <MiniNavbarComponent
              Title={"Features"}
              PicturesArray={FeatureArr}
              miniNavbar={miniNavbar}
              setMiniNavbar={setMiniNavbar}
            />
            <MiniNavbarComponent
              Title={"Company"}
              PicturesArray={CompanyArr}
              miniNavbar={miniNavbar}
              setMiniNavbar={setMiniNavbar}
            />
            <button className="Family-Epilogue-500 text-gray-500 text-xl text-start active:text-black">
              <a href="#">{SingulerArr[0]}</a>
            </button>
            <button className="Family-Epilogue-500 text-gray-500 text-xl text-start active:text-black">
              <a href="#">{SingulerArr[1]}</a>
            </button>
            <div className="w-full h-auto flex flex-col items-center justify-center gap-5">
              <button className="Family-Epilogue-500 text-gray-500 text-xl py-3  w-full active:text-black">
                {SingulerArr[2]}
              </button>
              <button className="Family-Epilogue-500 text-gray-500 py-3 text-xl rounded-2xl border-2 border-gray-500 w-full active:text-black active:border-black active:border-2">
                {SingulerArr[3]}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MobileNavbar;
