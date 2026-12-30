import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const GradeChart = ({ data = [] }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <RadarChart data={data}>
        <PolarGrid />
        <PolarAngleAxis dataKey="subject" />
        <PolarRadiusAxis />
        <Tooltip />
        <Legend />
        <Radar
          name="Nilai A"
          dataKey="A"
          stroke="#ea580c"
          fill="#ea580c"
          fillOpacity={0.5}
        />
        <Radar
          name="Nilai B"
          dataKey="B"
          stroke="#2563eb"
          fill="#2563eb"
          fillOpacity={0.4}
        />
        <Radar
          name="Nilai C"
          dataKey="C"
          stroke="#16a34a"
          fill="#16a34a"
          fillOpacity={0.3}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
};

export default GradeChart;
