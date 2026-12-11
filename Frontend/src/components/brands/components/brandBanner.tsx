import { Link } from "react-router-dom";
import { LuArrowRight, LuPlus, LuWandSparkles } from "react-icons/lu";
import brandBannerHero from "../../../assets/images/brand-banner-hero.jpg";

const BrandBanner = () => {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-blue-100/80 bg-gradient-to-br from-white via-blue-50/70 to-indigo-50/60 shadow-sm">
      {/* Subtle decorative ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-indigo-200/25 blur-3xl"
      />

      <div className="relative grid grid-cols-1 items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
        {/* Left Column: Copy & CTA */}
        <div className="flex flex-col items-start gap-4 tracking-normal lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100/80 px-3 py-1 text-xs font-medium text-blue-700">
            <LuWandSparkles className="text-sm" />
            AI-Powered Brand Studio
          </span>

          <h2 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl lg:text-[2rem]">
            Build a Brand That{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Stands Out
            </span>{" "}
            Everywhere
          </h2>

          <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            Turn your business identity into scroll-stopping social content.
            Define your brand voice, visual kit.
          </p>

          <div className="pt-2">
            <Link
              to="/brands/create-brand"
              className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-all duration-200 hover:bg-blue-700 hover:shadow-md hover:shadow-blue-600/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <LuPlus className="text-base" />
              <span>Create Brand</span>
              <LuArrowRight className="text-base transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Right Column: Relatable Hero Illustration */}
        <div className="flex items-center justify-center lg:col-span-5">
          <div className="w-full max-w-md overflow-hidden rounded-2xl border border-white/80 bg-white/60 shadow-md shadow-blue-900/5 lg:max-w-none">
            <img
              src={brandBannerHero}
              alt="Brand identity workspace showcasing logo design, color palette swatches, typography, and social media post previews"
              className="h-auto w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandBanner;