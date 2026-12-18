import Image from "next/image";

const previewImages: Record<string, { src: string; alt: string }> = {
  pms: {
    src: "/images/pms.png",
    alt: "Provincialization Management System preview",
  },
  "gmc-survey": {
    src: "/images/gmc-survey.png",
    alt: "GMC Household Survey mobile app preview",
  },
};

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
  return (
    <g
      transform={
        second
          ? "translate(340 48) rotate(3)"
          : "translate(172 30) rotate(-3)"
      }
    >
      <rect width="178" height="310" rx="22" fill="#18253a" />
      <rect x="7" y="7" width="164" height="296" rx="16" fill="#f7f9fc" />
      <rect x="57" y="13" width="64" height="11" rx="6" fill="#18253a" />
      <rect x="14" y="35" width="150" height="44" rx="9" fill={color} />
      <text x="24" y="54" fontSize="11" fill="white" fontWeight="bold">
        {payment ? "GMC Payment" : "Swachhata Sakhi"}
      </text>
      <text x="24" y="70" fontSize="9" fill="white" opacity=".82">
        {second
          ? payment
            ? "Receipt #8421"
            : "Ward 14 · Offline sync"
          : payment
            ? "Cashfree · Ward 14"
            : "Household survey"}
      </text>
      {!second ? (
        payment ? (
          <>
            <rect x="14" y="90" width="150" height="82" rx="9" fill="white" />
            <text x="24" y="112" fontSize="10" fill="#637089">
              Monthly fee
            </text>
            <text x="24" y="140" fontSize="24" fontWeight="bold">
              ₹240
            </text>
            <text x="24" y="159" fontSize="10" fill={color} fontWeight="bold">
              ● Ready to pay
            </text>
            <rect x="14" y="185" width="150" height="36" rx="9" fill={color} />
            <text
              x="54"
              y="207"
              fontSize="12"
              fill="white"
              fontWeight="bold"
            >
              Pay with UPI
            </text>
          </>
        ) : (
          [0, 1, 2].map((i) => (
            <g key={i} transform={`translate(14 ${90 + i * 58})`}>
              <rect width="150" height="48" rx="9" fill="white" />
              <rect x="12" y="14" width="70" height="8" rx="4" fill="#d7dee9" />
              <rect x="12" y="28" width="96" height="7" rx="3" fill="#e7ecf4" />
              <rect
                x="120"
                y="16"
                width="16"
                height="16"
                rx="4"
                fill={i < 2 ? color : "#e4e9f2"}
              />
            </g>
          ))
        )
      ) : (
        <>
          <rect x="14" y="90" width="150" height="58" rx="9" fill="white" />
          <text x="24" y="115" fontSize="12" fontWeight="bold">
            {payment ? "Paid · ₹240" : "24 records queued"}
          </text>
          <text x="24" y="133" fontSize="10" fill={color}>
            {payment ? "Verified in 1.2s" : "Synced when online"}
          </text>
          <rect x="14" y="158" width="150" height="114" rx="9" fill="#d9efe4" />
          <path
            d="M22 252c26-50 56-16 86-60 14-20 30-14 48-22"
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
  const image = previewImages[id];
  if (image) {
    return (
      <Image
        src={image.src}
        alt={image.alt}
        width={640}
        height={320}
        priority
      />
    );
  }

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