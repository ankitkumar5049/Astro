import React from "react";
import Strings from "../../constants/strings/string";
import { COLORS } from "../../constants/colors/Color";

const Hero: React.FC = () => {
  return (
    <div className="text-white py-14 w-full box-border
  bg-[length:200px,200px] md:bg-[length:300px,300px]"
  style={{ backgroundColor: COLORS.darkBg }}
  >

    {/* absolute inset-0 bg-[url('/images/backgroundLogo.png')] opacity-50 */}
  
  <div className="max-w-7xl mx-auto flex justify-between items-center flex-wrap px-5">
        {/* Left Side */}
    <div className="flex-1 min-w-[400px] relative flex items-center gap-6">
      {/* Image on the left */}
      <img
        src="/images/astro18.png"
        alt="Symbol"
        className="w-40 h-40 object-contain"
      />

      {/* Text on the right */}
      <div>
        <p className="text-xl tracking-widest">{Strings.hero.title}</p>
        <h1 className="text-5xl font-normal my-2">
          {Strings.profession}
        </h1>
        <h1 className="text-5xl font-bold my-2">
          <span
            style={{
              color: COLORS.goldPrimary,
              fontFamily: "'Playfair Display', serif", // Example luxury font
              fontStyle: "italic",
            }}
          >
            {Strings.name}
          </span>
        </h1>
        <p className="font-bold mb-5" style={{ color: COLORS.white }}>
          {Strings.hero.subtitle}
        </p>
      </div>
  </div>


        {/* Right Side */}
        <div className="flex-1 min-w-[300px] text-center">
          <p className="text-2xl mb-5">{Strings.hero.services}</p>

          <div className="flex justify-center gap-5 mb-5">
            <div className="bg-white rounded-xl p-2 w-40 h-40 flex items-center justify-center">
              <img src="/images/astro15.jpg" alt="Zodiac" className="max-w-[100%] max-h-[100%]" />
            </div>
            <div className="bg-white rounded-xl p-2 w-40 h-40 flex items-center justify-center">
              <img src="/images/astro15.jpg" alt="Tarot Cards" className="max-w-[100%] max-h-[100%]" />
            </div>
            <div className="bg-white rounded-xl p-2 w-40 h-40 flex items-center justify-center">
              <img src="/images/astro15.jpg" alt="Numerology" className="max-w-[100%] max-h-[100%]" />
            </div>
          </div>

          <p className="font-normal text-lg">{Strings.hero.contact}</p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
