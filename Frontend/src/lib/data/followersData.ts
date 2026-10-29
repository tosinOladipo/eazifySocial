type dataset = {
    label : string
    data : number[]
    backgroundColor : string[]
}

type data = {
    labels : string[]
    datasets : dataset[]
}


export const followerData : data = {
  labels: ['Instagram','Facebook', 'Tiktok'],
  datasets: [
    {
      label: 'Followers Growth',
      data: [100, 200, 300],
      backgroundColor: [
        '#FFDCB8',
        '#B8DCFF',
        '#F2E6FF',
      ]
    },
  ],
};