import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const StudentChart = ({ data = [] }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="faculty" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="count" fill="#ea580c" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default StudentChart;
