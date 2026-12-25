
"use client";

import { Navbar } from "./Navbar";
import { LoginStatus } from "../app-buttons/login-button";
import { useState } from "react";
import { MegaExamInfoMenu } from "./meg-menus/ExamMegaMenu";
import { BiAlignRight, BiDice6 } from "react-icons/bi";
import { MobileMenu } from "./mobile-menu";
import { Logo } from "./Logo";
import { useExamMenu } from "@/providers/MenuUIProvider";
import { PackageMegaMenu } from "./meg-menus/PackageExamMenu";
import { PreviousPaperMegaMenu } from "./meg-menus/PreviousPaperMegaMenu";
import { CourseMobileMenu } from "./course-mobile-menu";
import { OfferRibbon } from "./OfferRibbon";

export function Header() {
  const {
    openExams,
    setOpenExams,
    openPackages,
    setOpenPackage,
    openPaperSets,
    setOpenPaperSets,
  } = useExamMenu();

  const [mobileMenu, setMobileMenu] = useState(false);
  const [courseMobileMenu, setCourseMobileMenu] = useState(false);

  const toggleMenu = () => {
    setMobileMenu((prev) => !prev);
  };

  const toggleCourseMobileMenu = () => {
    setCourseMobileMenu((prev) => !prev);
  };

  const examsInfoHandler = () => {
    setOpenPackage(false);
    setOpenExams(true);
    setOpenPaperSets(false);
  };

  const packagesInfoHandler = () => {
    setOpenExams(false);
    setOpenPackage(true);
    setOpenPaperSets(false);
  };

  const papersInfoHandler = () => {
    setOpenExams(false);
    setOpenPackage(false);
    setOpenPaperSets(true);
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full bg-white border-b shadow z-50 lg:px-24 md:px-10 px-5">

        {/* Offer Ribbon */}
        <div className="-mx-5 md:-mx-10 lg:-mx-24">
          <OfferRibbon />
        </div>

        {/* Row 1: Logo · Paid navigation · Login */}
        <div className="h-16 flex items-center justify-between lg:max-w-7xl sm:max-w-3xl mx-auto border-b border-b-amber-600/20">
          <div className="flex justify-center items-center gap-5">
            <Logo />

            <div className="lg:block hidden">
              <Navbar
                group="paid"
                onExamsInfoClicked={examsInfoHandler}
                onPackagesInfoClicked={packagesInfoHandler}
                onPreviousPaperInfoClicked={papersInfoHandler}
              />
            </div>
          </div>

          <div className="hidden lg:block">
            <LoginStatus />
          </div>

          <div className="lg:hidden flex justify-center items-center gap-3">
            <button
              className="flex bg-amber-600 border border-amber-600 text-white items-center py-1 px-2 gap-2 rounded shadow"
              onClick={toggleCourseMobileMenu}
            >
              <BiDice6 className="text-lg" />
              <span className="text-[12px]">COURSES</span>
            </button>

            <BiAlignRight
              className="w-8 h-6 text-cyan-950/95 cursor-pointer"
              onClick={toggleMenu}
            />
          </div>
        </div>

        {/* Row 2: Free Resources */}
        <div className="hidden lg:flex lg:flex-col items-start lg:max-w-7xl sm:max-w-3xl mx-auto pb-2 mt-2">
          <span className="text-[8px] font-bold tracking-[0.14em] uppercase text-amber-900/50 whitespace-nowrap">
            Free Resources
          </span>

          <Navbar
            group="free"
            onExamsInfoClicked={examsInfoHandler}
            onPackagesInfoClicked={packagesInfoHandler}
            onPreviousPaperInfoClicked={papersInfoHandler}
          />
        </div>
      </header>

      {/* Exams Mega Menu */}
      {openExams && (
        <>
          <div
            className="fixed inset-0 bg-black/70 z-30"
            onClick={() => setOpenExams(false)}
          />

          <div className="fixed top-40 left-1/2 -translate-x-1/2 z-40 bg-white border border-gray-200 shadow-2xl rounded-b-md transition-all duration-200 lg:w-[75%]">
            <MegaExamInfoMenu onClose={() => setOpenExams(false)} />
          </div>
        </>
      )}

      {/* Packages Mega Menu */}
      {openPackages && (
        <>
          <div
            className="fixed inset-0 bg-black/70 z-30"
            onClick={() => setOpenPackage(false)}
          />

          <div className="fixed top-40 left-1/2 -translate-x-1/2 z-40 bg-white border border-gray-200 shadow-2xl rounded-b-md transition-all duration-200 lg:w-[75%]">
            <PackageMegaMenu onClose={() => setOpenPackage(false)} />
          </div>
        </>
      )}

      {/* Previous Papers Mega Menu */}
      {openPaperSets && (
        <>
          <div
            className="fixed inset-0 bg-black/70 z-30"
            onClick={() => setOpenPaperSets(false)}
          />

          <div className="fixed top-40 left-1/2 -translate-x-1/2 z-40 bg-white border border-gray-200 shadow-2xl rounded-b-md transition-all duration-200 lg:w-[75%]">
            <PreviousPaperMegaMenu
              onClose={() => setOpenPaperSets(false)}
            />
          </div>
        </>
      )}

      <MobileMenu open={mobileMenu} onClose={toggleMenu} />

      <CourseMobileMenu
        open={courseMobileMenu}
        onClose={toggleCourseMobileMenu}
      />
    </>
  );
}
