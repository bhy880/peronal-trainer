import { useEffect, useState } from "react";
import { BarChart } from "@mui/x-charts/BarChart";
import { getTrainings } from "../api";
import type { Training } from "../types";
import _ from "lodash";

function Statistics() {
  const [trainings, setTrainings] = useState<Training[]>([]);

  useEffect(() => {
    getTrainings()
      .then(data => setTrainings(data))
      .catch(err => console.error(err));
  }, []);



const dataset = Object.entries(_.groupBy(trainings, "activity")).map(
  ([activity, items]) => ({
    activity,
    minutes: _.sumBy(items, "duration"),
  })
);

  return (
    <div>
      <h2>Statistics</h2>
      <BarChart
        dataset={dataset}
        xAxis={[{ scaleType: "band", dataKey: "activity" }]}
        series={[{ dataKey: "minutes", label: "Duration (min)" }]}
        height={400}
      />
    </div>
  );
}

export default Statistics;