import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { followerData } from "../../lib/data/followersData";

ChartJS.register(ArcElement, Tooltip, Legend);

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
  },
};

const followersChart = () => {
  return (
    <div className="w-full h-30 flex flex-col gap-2">
      <Doughnut data={followerData} options={options} />
      <section className="w-full h-20 flex flex-wrap gap-1 items-center justify-center ">
        {followerData.labels.map((item: string, index: number) => (
          <div key={index} className="flex items-center gap-1 text-xxs">
            <div
              className="w-3 h-3 rounded-full"
              style={{
                backgroundColor:
                  followerData.datasets[0].backgroundColor[index],
              }}
            />
            <span>{item}</span>
          </div>
        ))}
      </section>
    </div>
  );
};

export default followersChart;
