import React from "react";
import Card from "../Elements/Card";
import {
  GaugeContainer,
  GaugeReferenceArc,
  GaugeValueArc,
  useGaugeState,
} from "@mui/x-charts/Gauge";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined";
import TrackChangesOutlinedIcon from "@mui/icons-material/TrackChangesOutlined";

// jarum meteran
function Needle() {
  const { valueAngle, outerRadius, cx, cy } = useGaugeState();
  if (valueAngle === null) return null;

  const x = cx + outerRadius * 0.85 * Math.sin(valueAngle);
  const y = cy - outerRadius * 0.85 * Math.cos(valueAngle);

  return (
    <g>
      <line x1={cx} y1={cy} x2={x} y2={y} stroke="var(--color-primary)" strokeWidth={3} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={4} fill="var(--color-primary)" />
    </g>
  );
}

function CardGoal() {
  const achieved = 12500;
  const target = 20000;

  return (
    <Card
      title="Goals"
      desc={
        <div className="h-full flex flex-col">
          <div className="flex justify-between items-center border-b border-gray-05 pb-3">
            <div className="flex items-center">
              <span className="text-2xl font-bold me-3">${target}</span>
              <div className="bg-special-mainBg rounded-md p-1 flex">
                <EditOutlinedIcon fontSize="small" />
              </div>
            </div>
            <span>Nov, 2023</span>
          </div>

          <div className="flex-1 flex justify-between items-center">
            <div>
              <div className="flex mb-4">
                <EmojiEventsOutlinedIcon className="me-2 text-gray-01" />
                <div>
                  <div className="text-xs text-gray-02">Target Achieved</div>
                  <div className="font-bold">${achieved}</div>
                </div>
              </div>
              <div className="flex">
                <TrackChangesOutlinedIcon className="me-2 text-gray-01" />
                <div>
                  <div className="text-xs text-gray-02">This Month Target</div>
                  <div className="font-bold">${target}</div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <div className="flex items-end">
                <span className="text-xs text-gray-03">$0</span>
                <GaugeContainer
                  width={140}
                  height={90}
                  value={achieved}
                  valueMax={target}
                  startAngle={-90}
                  endAngle={90}
                  innerRadius="75%"
                  outerRadius="100%"
                >
                  <GaugeReferenceArc />
                  <GaugeValueArc style={{ fill: "var(--color-primary)" }} />
                  <Needle />
                </GaugeContainer>
                <span className="text-xs text-gray-03">$20K</span>
              </div>
              <div className="font-bold">12K</div>
              <div className="text-xs">Target vs Achievement</div>
            </div>
          </div>
        </div>
      }
    />
  );
}

export default CardGoal;