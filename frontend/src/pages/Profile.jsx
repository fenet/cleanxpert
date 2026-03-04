import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { trackEvent } from "../lib/analytics";
import { Star } from "lucide-react";

export default function Profile() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const storedConsent = localStorage.getItem("cookieConsent");
    const storedTime = localStorage.getItem("cookieConsentTime");

    if (!storedConsent || !storedTime) {
      setShowBanner(true);
      return;
    }

    const now = Date.now();
    const oneDay = 24 * 60 * 60 * 1000;
    if (now - parseInt(storedTime, 10) > oneDay) {
      setShowBanner(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("cookieConsent", "true");
    localStorage.setItem("cookieConsentTime", Date.now().toString());
    setShowBanner(false);
    window.dispatchEvent(
      new CustomEvent("consentChanged", { detail: { consent: true } })
    );
  };

  const declineCookies = () => {
    localStorage.setItem("cookieConsent", "false");
    localStorage.setItem("cookieConsentTime", Date.now().toString());
    setShowBanner(false);
    window.dispatchEvent(
      new CustomEvent("consentChanged", { detail: { consent: false } })
    );
  };

  const handleSelectWorker = (workerId) => {
    trackEvent("Profile_Select_Worker", { workerId });
    navigate(`/book?worker=${workerId}`);
  };

  const workers = [
    { id: "emmaH", name: "Emma H.", rating: 4.96, reviews: 182 },
    { id: "claireB", name: "Claire B.", rating: 4.9, reviews: 128 },
    { id: "nicoleS", name: "Nicole S.", rating: 4.85, reviews: 97 },
    { id: "dianeF", name: "Diane F.", rating: 4.93, reviews: 175 },
    { id: "lauraG", name: "Laura G.", rating: 4.92, reviews: 143 },
  ];

  return (
    <div className="flex flex-col min-h-screen pb-24 md:pb-0 bg-gray-50">
      <main className="max-w-6xl mx-auto px-6 pt-6 pb-16 flex-1 w-full">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#000000]">
            {t("profile.title")}
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            {t("profile.subtitle")}
          </p>
        </header>

        <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {workers.map((worker) => (
            <article
              key={worker.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-transform duration-200 hover:-translate-y-1 p-6 flex flex-col space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold text-[#000000]">
                  {worker.name.toUpperCase()}
                </h2>
                
                <span className="flex items-center text-[#facc15] font-semibold">
                  <Star size={20} className="fill-[#facc15] text-[#facc15] mr-1" />
                  {worker.rating.toFixed(2)}
                </span>
              </div>
              <p className="text-sm text-gray-500">
                {t("profile.rating", {
                  rating: worker.rating.toFixed(2),
                  reviews: worker.reviews,
                })}
              </p>
              <button
                type="button"
                onClick={() => handleSelectWorker(worker.id)}
                className="mt-auto inline-flex items-center justify-center bg-gradient-to-r from-[#5be3e3] via-[#0097b2] to-[#48c6ef] text-white font-semibold px-4 py-3 rounded-xl shadow-md hover:shadow-lg hover:scale-[1.02] transition"
              >
                {t("profile.choose")}
              </button>
            </article>
          ))}
        </section>
      </main>

      {showBanner && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg max-w-md text-center space-y-4">
            <p className="text-gray-700">
              {t("cookies.msg")}
              <Link to="/privacy" className="underline text-[#5be3e3]">
                {t("cookies.privacyPolicy")}
              </Link>
              .
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => {
                  declineCookies();
                  trackEvent("Cookie_Decline_Click", {
                    consent: false,
                    source: "banner",
                  });
                }}
                className="bg-gray-300 text-black px-6 py-2 rounded-md font-semibold hover:opacity-90 transition"
              >
                {t("cookies.decline")}
              </button>
              <button
                onClick={() => {
                  acceptCookies();
                  trackEvent("Cookie_Accept_Click", {
                    consent: true,
                    source: "banner",
                  });
                }}
                className="bg-[#5be3e3] text-black px-6 py-2 rounded-md font-semibold hover:opacity-90 transition"
              >
                {t("cookies.accept")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}