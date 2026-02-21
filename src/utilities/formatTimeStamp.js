export function formatTimestamp(timestamp) {
  const dateObj = new Date(timestamp);

  const optionsDate = {
    day: "2-digit",
    month: "short",
    year: "numeric",
  };

  const optionsTime = {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  };

  const formattedDate = dateObj.toLocaleDateString("en-GB", optionsDate);
  const formattedTime = dateObj.toLocaleTimeString("en-US", optionsTime);

  return {
    date: formattedDate,
    time: formattedTime,
  };
}
