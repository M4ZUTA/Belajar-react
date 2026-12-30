import { useQuery } from "@tanstack/react-query";
import { getChart } from "@/Utils/Apis/ChartApi";

export const useChart = () =>
  useQuery({
    queryKey: ["chart"],
    queryFn: getChart,
    select: (res) => res?.data ?? {},
  });
