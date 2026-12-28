import { deliveryMap } from "@/content/lines";

// Sizes are in SVG units. Lines run flat, turn 45 degrees and arrive side by
// side at the last station.
interface MapSize {
  width: number;
  rowGap: number;
  labelWidth: number;
  /** x of the last station */
  end: number;
  stationXs: number[];
}

const LARGE: MapSize = { width: 700, rowGap: 46, labelWidth: 126, end: 646, stationXs: [172, 267, 362, 457] };
const SMALL: MapSize = { width: 345, rowGap: 36, labelWidth: 126, end: 294, stationXs: [] };

const TOP = 34;
const TRACK_GAP = 13;

function DeliveryMapDrawing({ size, className }: { size: MapSize; className: string }) {
  const middle = (deliveryMap.length - 1) / 2;
  const centerY = TOP + middle * size.rowGap;
  const height = TOP * 2 + (deliveryMap.length - 1) * size.rowGap;
  const halfStop = middle * TRACK_GAP + 12;

  return (
    <svg
      viewBox={`0 0 ${size.width} ${height}`}
      role="img"
      aria-label="Map: cloud, on-premises, infrastructure, CI/CD, AI and automation, containers, observability, security, scripting and more DevOps lines all lead to production"
      className={className}
    >
      {deliveryMap.map(({ line, label, stations }, index) => {
        const y = TOP + index * size.rowGap;
        const arriveY = centerY + (index - middle) * TRACK_GAP;
        const rise = Math.abs(arriveY - y);
        // Outer lines turn a little later, which keeps the gap even on the slope
        const arriveX = size.end - 34 + Math.abs(index - middle) * 5;
        const path = `M ${size.labelWidth - 8} ${y} H ${arriveX - rise} L ${arriveX} ${arriveY} H ${size.end}`;
        return (
          <g key={line} data-line={line}>
            <path d={path} fill="none" stroke="var(--line)" strokeWidth={9} strokeLinejoin="round" />
            <path
              d={path}
              fill="none"
              stroke="var(--background)"
              strokeWidth={3.5}
              strokeLinecap="round"
              className="map-train"
              style={{ animationDelay: `${0.4 + index * 0.25}s` }}
            />
            <rect x={0} y={y - 15} width={size.labelWidth} height={30} rx={6} fill="var(--line)" />
            <text
              x={size.labelWidth / 2}
              y={y + 5}
              textAnchor="middle"
              fill="var(--on-line)"
              className="font-display text-[15px] font-semibold"
            >
              {label}
            </text>
            {size.stationXs.slice(0, stations.length).map((x, station) => (
              <g key={stations[station]}>
                <circle cx={x} cy={y} r={7.5} fill="var(--background)" stroke="var(--foreground)" strokeWidth={3} />
                <text
                  x={x}
                  y={y - 15}
                  textAnchor="middle"
                  fill="var(--foreground)"
                  className="font-display text-[14px] font-medium"
                >
                  {stations[station]}
                </text>
              </g>
            ))}
          </g>
        );
      })}
      <rect
        x={size.end - 11}
        y={centerY - halfStop}
        width={22}
        height={halfStop * 2}
        rx={11}
        fill="var(--background)"
        stroke="var(--foreground)"
        strokeWidth={4}
      />
      <text
        x={size.width}
        y={centerY + halfStop + 38}
        textAnchor="end"
        fill="var(--foreground)"
        className="font-display text-[17px] font-bold"
      >
        Production
      </text>
    </svg>
  );
}

export function DeliveryMap() {
  return (
    <>
      <DeliveryMapDrawing size={SMALL} className="w-full max-w-md sm:hidden" />
      <DeliveryMapDrawing size={LARGE} className="hidden w-full sm:block" />
    </>
  );
}
