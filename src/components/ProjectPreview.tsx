// Illustrative interfaces with sample data, independent of the live demos.
const dashboards = {
  pms: {
    name: "PMS",
    heading: "Institution overview",
    labels: ["Institutions", "Educators", "Districts"],
    values: ["10,000+", "35,000+", "33"],
    color: "#405ad6",
    bg: "#acbdf9",
  },
  goodair: {
    name: "GoodAir",
    heading: "Air quality",
    labels: ["Air quality index", "Temperature", "Humidity"],
    values: ["32", "24°C", "62%"],
    color: "#007d91",
    bg: "#95d6e5",
  },
  "scholarship-portal": {
    name: "MAC",
    heading: "Scholarships",
    labels: ["Applications", "Verified", "In review"],
    values: ["1,284", "926", "358"],
    color: "#8851bf",
    bg: "#d7b9ee",
  },
};

function Dashboard({ data: d }: { data: typeof dashboards.pms }) {
  return (
    <g transform="translate(65 40)">
      <rect width="510" height="340" rx="13" fill="#f6f8fc" />
      <path d="M13 0H100V340H0V13Q0 0 13 0" fill="#192345" />
      <path d="M14 24l10-6 10 6-10 6zM17 28v5l7 3 7-3v-5l-7 4z" fill="#fff" />
      <text x="40" y="32" fontSize="14" fill="white" fontWeight="bold">
        {d.name}
      </text>
      {["Overview", "Reports", "Records", "Analytics", "Settings"].map(
        (label, i) => (
          <g key={label} transform={`translate(8 ${60 + i * 34})`}>
            {!i && <rect width="84" height="26" rx="5" fill={d.color} />}
            <g fill={i ? "#afb9df" : "white"}>
              <path d="M10 9h4v4h-4zm6 0h4v4h-4zm-6 6h4v4h-4zm6 0h4v4h-4z" />
              <text x="28" y="17" fontSize="10">
                {label}
              </text>
            </g>
          </g>
        ),
      )}
      <text x="120" y="38" fontWeight="bold" fontSize="19">
        {d.heading}
      </text>
      <circle cx="476" cy="30" r="13" fill={d.color} />
      <text x="468" y="34" fontSize="10" fill="white">
        SH
      </text>
      {d.labels.map((l, i) => (
        <g key={l} transform={`translate(${120 + i * 126} 60)`}>
          <rect width="116" height="70" fill={i ? "white" : d.color} rx="7" />
          <g fill={i ? "#192345" : "white"}>
            <text x="12" y="22" fontSize="11">
              {l}
            </text>
            <text x="12" y="52" fontWeight="bold" fontSize="21">
              {d.values[i]}
            </text>
          </g>
        </g>
      ))}
      <rect x="120" y="144" width="240" height="162" rx="8" fill="white" />
      <text x="135" y="168" fontSize="12" fontWeight="bold">
        Monthly activity
      </text>
      {[190, 215, 240, 265].map((y) => (
        <path key={y} d={`M135 ${y}h210`} stroke="#e5e8ef" />
      ))}
      {[36, 55, 46, 70, 54, 66, 77, 58, 71, 86, 65, 91].map((h, i) => (
        <rect
          key={i}
          x={136 + i * 17.6}
          y={280 - h}
          width="11"
          height={h}
          fill={d.color}
          opacity={i % 2 ? 1 : 0.6}
          rx="3"
        />
      ))}
      <rect x="372" y="144" width="118" height="162" rx="8" fill="white" />
      <text x="386" y="168" fontSize="12" fontWeight="bold">
        Distribution
      </text>
      <circle
        cx="431"
        cy="232"
        r="37"
        fill="none"
        stroke="#e1e6f3"
        strokeWidth="13"
      />
      <circle
        cx="431"
        cy="232"
        r="37"
        fill="none"
        stroke={d.color}
        strokeDasharray="159 240"
        strokeWidth="13"
        transform="rotate(-90 431 232)"
      />
      <text x="410" y="239" fontSize="20" fontWeight="bold">
        68%
      </text>
    </g>
  );
}

function Phone({ payment, second }: { payment: boolean; second: boolean }) {
  const color = payment ? "#a34620" : "#006650";
  const labels = payment
    ? ["Service fee", "Payment method", "Confirmation"]
    : ["Household details", "Waste collection", "Segregation"];
  return (
    <g
      transform={
        second
          ? "translate(310 65) rotate(10 94 180)"
          : "translate(103 24) rotate(-10 94 180)"
      }
    >
      <rect
        width="188"
        height="380"
        fill="#101615"
        rx="32"
        stroke="#515753"
        strokeWidth="3"
      />
      <rect x="6" y="6" width="176" height="368" rx="26" fill="#fafcfb" />
      <rect x="66" y="11" width="56" height="14" rx="7" fill="#101615" />
      <text x="24" y="23" fontSize="9" fontWeight="bold">
        9:41
      </text>
      <path d="M141 20h8m3 0h10" stroke="#101615" strokeWidth="4" />
      <text x="21" y="55" fontSize="14" fontWeight="bold">
        {second
          ? payment
            ? "Payment details"
            : "New survey"
          : "Swachhata Sakhi"}
      </text>
      <text x="21" y="73" fill="#566762" fontSize="10">
        Ward 12 · Guwahati
      </text>
      {second ? (
        <>
          <path d="M21 92h144" stroke="#e5ebe7" strokeWidth="5" />
          <path d="M21 92h94" stroke={color} strokeWidth="5" />
          {labels.map((l, i) => (
            <g key={l} transform={`translate(20 ${115 + i * 54})`}>
              <rect width="148" height="44" rx="8" fill="#eef2ef" />
              <circle
                cx="17"
                cy="22"
                r="8"
                fill={i === 2 ? "#b9c5c1" : color}
              />
              <path
                d="M13 22l3 3 5-6"
                stroke="white"
                strokeWidth="2"
                fill="none"
              />
              <text x="32" y="26" fontSize="11" fontWeight="bold">
                {l}
              </text>
            </g>
          ))}
        </>
      ) : (
        <>
          <rect x="19" y="87" width="150" height="74" rx="10" fill={color} />
          <text x="32" y="109" fontSize="10" fill="white">
            {payment ? "Collected today" : "Households surveyed"}
          </text>
          <text x="32" y="140" fontSize="24" fill="white" fontWeight="bold">
            {payment ? "₹ 2,450" : "24 / 36"}
          </text>
          <rect
            x="19"
            y="175"
            width="150"
            height="115"
            fill="#dbe8d9"
            rx="10"
          />
          <path
            d="M20 240L85 221 110 176M54 175L72 224 60 290M23 191L168 237M36 274L168 199M95 215L142 289"
            stroke="white"
            strokeWidth="6"
            fill="none"
          />
          <path
            d="M75 214a14 14 0 1 1 28 0q0 9-14 25-14-16-14-25"
            fill={color}
          />
          <circle cx="89" cy="214" r="5" fill="white" />
        </>
      )}
    </g>
  );
}

export default function ProjectPreview({ id }: { id: string }) {
  const data = dashboards[id as keyof typeof dashboards];
  const payment = id === "gmc-payment";
  return (
    <svg
      viewBox="0 0 640 320"
      aria-hidden="true"
      fontFamily="Arial,sans-serif"
      fill="#18253a"
      style={{ background: data?.bg ?? (payment ? "#f7bd97" : "#9ddbc1") }}
    >
      <defs>
        <linearGradient id={`wash-${id}`} x2="1" y2="1">
          <stop stopColor="white" stopOpacity=".36" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="640" height="320" fill={`url(#wash-${id})`} />
      <g style={{ filter: "drop-shadow(0 12px 16px #15274838)" }}>
        {data ? (
          <Dashboard data={data} />
        ) : (
          <>
            <Phone payment={payment} second={false} />
            <Phone payment={payment} second />
          </>
        )}
      </g>
    </svg>
  );
}
