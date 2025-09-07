export default function WordCount({ text = "" }) {
  const countWords = (str) => {
    const s = (str || "").trim();
    return s ? s.split(/\s+/).length : 0;
  };

  return (
    <div className="p-3 bg-green-100 rounded-lg shadow mt-2">
      <h2 className="font-bold">Word Count:</h2>
      <p>{countWords(text)} words</p>
    </div>
  );
}
