import React from "react";
import FooterAbout from "./FooterAbout";
import FooterServices from "./FooterServices";
import FooterSubscribe from "./FooterSubscribe";
import { COLORS } from "../../constants/colors/Color";

const Footer: React.FC = () => {
  return (
    <footer className="w-full">
      {/* Top strip */}
      <div
        className="py-3 text-center"
        style={{ backgroundColor: COLORS.darkCard, color: COLORS.textLight }}
      >
        <p className="text-sm font-medium">
          Trusted & Professional India's No.1 Astrologer
        </p>
      </div>

      {/* Divider */}
      <div className="border-b" style={{ borderColor: COLORS.textMuted }} />

      {/* Main footer content */}
      <div className="bg-black py-12 px-6 md:px-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <FooterAbout />
          <FooterServices />
          <FooterSubscribe />
        </div>
      </div>

      {/* Bottom copyright strip */}
      <div className="py-4 text-center bg-black text-gray-400 text-sm">
        <p>
          Copyright © {new Date().getFullYear()} | Powered by{" "}
          <a
            href="https://wpastra.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:underline"
          >
            Astra WordPress Theme
          </a>
        </p>
      </div>

      {/* Back-to-top button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 w-10 h-10 flex items-center justify-center rounded-md shadow-lg text-white"
        style={{ backgroundColor: COLORS.goldPrimary }}
      >
        ↑
      </button>
    </footer>
  );
};

export default Footer;
