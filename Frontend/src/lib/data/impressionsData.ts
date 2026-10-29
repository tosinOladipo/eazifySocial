
type dataset = {
    label : string
    data : number[]
    backgroundColor : string
    borderRadius : number
}

type data = {
    labels : string[]
    datasets : dataset[]
}


export const chartData : data = {
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat","Sun"],
  datasets: [
    {
      label: "Impressions",
      data: [12000, 19000, 15000, 25000, 22000, 30000, 8000],
      backgroundColor: "#6495ED",
      borderRadius: 3,
    },

    {
      label: "Reach",
      data: [5000, 6000, 7000, 8000, 9000, 10000, 8000],
      backgroundColor: "#B6D0E2",
      borderRadius: 3,
    },
  ],
};