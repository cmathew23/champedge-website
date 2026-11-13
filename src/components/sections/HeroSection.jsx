import heroImage from "../../assets/images/CETECH-LOGINSCREEN1.png";

const primaryBtn =
  "type-btn inline-flex items-center justify-center rounded-lg bg-orange-500 px-6 py-2.5 text-white transition-colors hover:bg-orange-600";

export default function HeroSection() {
  return (
    <section className="section-y border-b border-slate-100 bg-white">
      <div className="container mx-auto min-w-0 max-w-full px-4">
        <div className="grid min-w-0 gap-10 lg:grid-cols-2 lg:items-center lg:gap-16 lg:gap-y-14">
          <div className="min-w-0 max-w-xl">
            <p className="type-eyebrow-brand mb-4 text-orange-600">
              Peakflow by Champedge
            </p>
            <h1 className="type-display-hero text-balance text-slate-900">
              AI-Powered Athlete Management & Performance Platform
            </h1>
            <p className="type-lede mt-6 text-slate-600">
              Structured athlete intelligence, coach workflows, and AI-assisted
              training planning for sports academies and coaching teams.
            </p>
            <div className="mt-10 flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="/contact"
                className={`${primaryBtn} w-full shrink-0 justify-center sm:w-auto`}
              >
                Request Demo
              </a>
            </div>
          </div>
          <div className="min-w-0 lg:min-h-0">
            <img
              src={heroImage}
              alt="Peakflow sign-in screen"
              width={1430}
              height={702}
              className="h-auto w-full max-w-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
