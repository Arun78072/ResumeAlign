// export const baseUrl = "http://localhost:3000";
export const baseUrl = 'https://spark.sdnaprod.com'
export const backendUrl = 'https://neo.sdnaprod.com/spark-backend'

export const formateDate = (dates) => {
  const date = new Date(dates);
  const options = { year: "numeric", month: "long", day: "numeric" };
  const formattedDate = date.toLocaleDateString("en-US", options);
  return formattedDate;
};
