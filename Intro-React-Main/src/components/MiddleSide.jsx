import { ImageObject, ContentTextArray } from "../database/TextDataBase";

const LogosSupporter = ({
  picture_one,
  picture_two,
  picture_three,
  picture_four,
}) => {
  const PicturesArr = [picture_one, picture_two, picture_three, picture_four];

  return (
    <>
      <div className="w-full xl:w-[70%] h-auto flex items-center justify-center gap-2 xl:gap-10 mt-10">
        {PicturesArr.map((elements, index) => {
          return (
            <img
              src={elements}
              alt=""
              key={index}
              className="flex-1 w-10 xl:w-auto"
            />
          );
        })}
      </div>
    </>
  );
};

const MiddleSide = () => {
  return (
    <>
      <div className="w-full h-auto flex flex-col xl:flex-row-reverse xl:justify-between xl:px-40">
        <div className="w-full xl:w-auto h-auto ">
          <picture>
            <source
              media="(min-width: 1280px)"
              srcSet={ImageObject.ImageHeroDekstopIMG}
            />
            <img
              src={ImageObject.ImageHeroMobileIMG}
              alt=""
              className="w-full h-auto  "
            />
          </picture>
        </div>

        {ContentTextArray.map((elements, index) => {
          return (
            index == 1 &&
            elements.map((elements_1, index_1) => (
              <div
                className="w-full  h-auto px-4 flex flex-col items-center xl:items-start justify-center mt-15 gap-5 "
                key={index_1}
              >
                <h1 className="text-4xl Family-Epilogue-700 text-center xl:text-7xl xl:max-w-[76%] xl:text-start">
                  {elements_1.Make_Remote_Work}
                </h1>
                <p className="text-[hsl(0,0%,41%)] text-center xl:text-start xl:text-xl xl:max-w-[60%]">
                  {elements_1.MiddleText}
                </p>
                <button
                  type="button"
                  className="px-5 py-4 rounded-2xl lg:px-10 hover:bg-white hover:text-black border-2 hover:border-black bg-black text-white Family-Epilogue-500 cursor-pointer xl:mt-10 Animation-Basic-Class"
                >
                  {elements_1.ButtonText}
                </button>
                <LogosSupporter
                  picture_one={ImageObject.ClientDatabizIMG}
                  picture_two={ImageObject.ClientAudiophileIMG}
                  picture_three={ImageObject.ClientMeetIMG}
                  picture_four={ImageObject.ClientMakerIMG}
                />
              </div>
            ))
          );
        })}
      </div>
    </>
  );
};

export default MiddleSide;
