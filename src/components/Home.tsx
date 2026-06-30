"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const phrases = [
    { text: "track expenses.", color: "text-darkGreen" },
    { text: "keep to your budget.", color: "text-darkBlue" },
    { text: "save memories.", color: "text-darkPurple" },
    { text: "see where you travelled.", color: "text-hotRed" },
  ];

  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const interval = setInterval(() => {
      // Fade out
      setVisible(false);

      // Wait for fade-out to finish
      timeout = setTimeout(() => {
        setIndex((prev) => (prev + 1) % phrases.length);

        // Fade back in
        setVisible(true);
      }, 500);
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [phrases.length]);

  return (
    <section className="w-full py-10" id="home">
      <div className="container mx-auto px-8">
        <div className="flex flex-col lg:flex-row gap-10 max-w-6xl mx-auto">
          <div className="flex-1 mx-auto ">
            <div className="max-w-lg">
              <h1 className="text-center heading-1 lg:text-left font-bold leading-tight pt-8 lg:pt-0">
                Use Travel Diary to{" "}
                <span
                  className={`
                          transition-all
                          duration-500
                          inline-block
                          ${
                            visible
                              ? "opacity-100 translate-y-0"
                              : "opacity-0 translate-y-2"
                          }
                          ${phrases[index].color}
                        `}
                >
                  {phrases[index].text}
                </span>
              </h1>

              <div className="hidden lg:block">
                <p className="text-lg my-6 max-w-xs">
                  Keep track of your travel expenses in a fun and easy way.
                </p>

                <div className="flex flex-row gap-6">
                  <Link
                    href="https://apps.apple.com/sg/app/travel-diary-budget-tracker/id6477442996"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Image
                      width={1000}
                      height={298}
                      src="/images/app-store-badge.png"
                      alt="Get it on Google Play"
                      className="w-40 h-auto"
                    />
                  </Link>
                  <Link
                    href="https://play.google.com/store/apps/details?id=com.brianlimjj.triptracker&pcampaignid=web_share"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Image
                      width={1000}
                      height={298}
                      src="/images/google-play-badge.png"
                      alt="Get it on Google Play"
                      className="w-40 h-auto"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 mx-auto">
            <Image
              src="/images/hero.png"
              alt="Travel Diary"
              width={554}
              height={554}
              className="mx-auto w-auto"
              loading="eager"
            />
          </div>
          <div className="lg:hidden mx-auto">
            <p className="text-lg mb-6 max-w-xs">
              Keep track of your travel expenses in a fun and easy way.
            </p>

            <div className="flex flex-col items-center justify-center sm:flex-row gap-6">
              <Link
                href="https://apps.apple.com/sg/app/travel-diary-budget-tracker/id6477442996"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  width={1000}
                  height={298}
                  src="/images/app-store-badge.png"
                  alt="Get it on Google Play"
                  className="w-40 h-auto"
                />
              </Link>
              <Link
                href="https://play.google.com/store/apps/details?id=com.brianlimjj.triptracker&pcampaignid=web_share"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  width={1000}
                  height={298}
                  src="/images/google-play-badge.png"
                  alt="Get it on Google Play"
                  className="w-40 h-auto"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
