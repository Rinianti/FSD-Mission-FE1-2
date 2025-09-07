export default function CapitalizeText({ text = "" }) {
  const capitalizeFirst = (str) => {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  return (
    <div className="p-3 bg-blue-100 rounded-lg shadow">
      <h2 className="font-bold">Capitalized:</h2>
      <p>{capitalizeFirst(text)}</p>
    </div>
  );
}
