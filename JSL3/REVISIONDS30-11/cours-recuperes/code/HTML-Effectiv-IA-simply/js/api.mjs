export const fetchBoardData = async () => {
  const response = await fetch("./data/test.json");
  if (!response.ok) throw new Error("Unable to load board data.");
  const data = await response.json();
  return data;
};
