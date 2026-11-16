const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

function GolfIcon({ className }) {
  return (
    <svg {...iconProps} className={className}>
      <path d="M6 20.75V3.25" />
      <path d="M6 4.1 16.75 8.15 6 12.2" />
      <path d="M3.25 20.75h5.5" />
      <circle cx="17.6" cy="17.35" r="3" />
    </svg>
  );
}

function BasketballIcon({ className }) {
  return (
    <svg {...iconProps} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3v18" />
      <path d="M3 12h18" />
      <path d="M8.1 5.4c-2.7 2.8-2.7 10.4 0 13.2" />
      <path d="M15.9 5.4c2.7 2.8 2.7 10.4 0 13.2" />
    </svg>
  );
}

function FootballIcon({ className }) {
  return (
    <svg {...iconProps} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8 15.8 10.76 14.35 15.24 9.65 15.24 8.2 10.76Z" />
      <path d="M12 8V3" />
      <path d="M15.8 10.76 20.56 9.22" />
      <path d="M14.35 15.24 17.29 19.28" />
      <path d="M9.65 15.24 6.71 19.28" />
      <path d="M8.2 10.76 3.44 9.22" />
    </svg>
  );
}

const sports = [
  { name: "Golf", icon: GolfIcon },
  { name: "Basketball", icon: BasketballIcon },
  { name: "Football", icon: FootballIcon },
];

export default function SportProofSection() {
  return (
    <section className="section-y border-b border-slate-100 bg-white">
      <div className="container mx-auto min-w-0 max-w-full px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="type-heading-section stack-heading text-balance text-slate-900">
            Sports Supported
          </h2>
          <p className="type-lede stack-lede text-slate-600">
            Sport-specific athlete performance planning.
          </p>
        </div>

        <ul className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-3 sm:gap-6">
          {sports.map(({ name, icon: Icon }) => (
            <li
              key={name}
              className="flex flex-col items-center justify-center rounded-2xl border border-slate-100 bg-white px-6 py-8 text-center"
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-600">
                <Icon className="h-8 w-8" />
              </span>
              <h3 className="type-heading-card mt-4 text-slate-900">{name}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
