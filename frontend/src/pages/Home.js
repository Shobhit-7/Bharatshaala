import React, { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";
import Carousel from "../components/Carousel";
import MarketCard from "../components/MarketCard";
import LoadingSpinner from "../components/LoadingSpinner";
import { useLanguage } from "../context/LanguageContext";
import "../App.css";

import car1 from "../images/markets/commercial.png";
import car2 from "../images/markets/jaipur.png";
import car3 from "../images/markets/laad.png";
import car4 from "../images/markets/mysore.png";
import car5 from "../images/markets/dilli_haat.png";

import jaipurImg from "../images/markets/jaipur.png";
import chandniChowkImg from "../images/markets/chandni.png";
import laadBazaarImg from "../images/markets/laad.png";

const images = [car1, car2, car3, car4, car5];

export default function Home() {
  const { t } = useLanguage();

  const [loading, setLoading] = useState(true);
  const [popularMarkets, setPopularMarkets] = useState([]);

  const { ref: heroRef, inView: heroInView } = useInView({ triggerOnce: true });

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
      loadMarkets();
    }, 800);
  }, []);

  const loadMarkets = () => {
    setPopularMarkets([
      {
        id: "pinkcity",
        name: "Pink City Bazaar",
        image: jaipurImg,
        href: "/markets/pinkcity"
      },
      {
        id: "chandni",
        name: "Chandni Chowk",
        image: chandniChowkImg,
        href: "/markets/chandni"
      },
      {
        id: "laad",
        name: "Laad Bazaar",
        image: laadBazaarImg,
        href: "/markets/laad"
      }
    ]);
  };

  if (loading) return <LoadingSpinner message={t("loading")} />;

  return (
    <div className="min-h-screen">

      {/* HERO */}
      <div ref={heroRef} className="pt-20 text-center">

        <h1 className="text-6xl font-bold mb-6">
          {t("heritage")} <br />
          <span className="text-yellow-400">{t("gateway")}</span>
        </h1>

        <p className="text-xl mb-8">{t("subtitle")}</p>

        <div className="flex justify-center gap-6">
          <a href="/markets" className="btn-primary">
            {t("exploreMarkets")}
          </a>

          <a href="/categories" className="btn-secondary">
            {t("viewCategories")}
          </a>
        </div>
      </div>

      {/* CAROUSEL */}
      <div className="max-w-6xl mx-auto mt-16">
        <Carousel images={images} />
      </div>

      {/* MARKETS */}
      <div className="max-w-6xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
        {popularMarkets.map((m) => (
          <MarketCard key={m.id} market={m} />
        ))}
      </div>
    </div>
  );
}
