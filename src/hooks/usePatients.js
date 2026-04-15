import { useQuery } from "@tanstack/react-query";

const fetchPatients = async () => {
  const encoded = btoa("coalition:skills-test");
  const response = await fetch(
    "https://fedskillstest.coalitiontechnologies.workers.dev",
    { headers: { Authorization: `Basic ${encoded}` } }
  );
  if (!response.ok) throw new Error("Failed to fetch data");
  return response.json();
};

export const usePatients = () => {
  return useQuery({
    queryKey: ["patients"],
    queryFn: fetchPatients,
    staleTime: 5 * 60 * 1000,
  });
};
