import { useState } from "react";

// CapitalizeText Component (capitalize all words)
function CapitalizeText({ text = "" }) {
  const capitalizeWords = (str) => {
    if (!str) return "";
    return str
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <div className="p-3 bg-blue-100 rounded-lg shadow">
      <h2 className="font-bold">Capitalized:</h2>
      <p>{capitalizeWords(text)}</p>
    </div>
  );
}

// WordCount Component
function WordCount({ text = "" }) {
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

// Main CRUD App
export default function CrudApp() {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleSubmit = () => {
    const value = input.trim();
    if (!value) return;

    if (editIndex !== null) {
      const updated = [...items];
      updated[editIndex] = value;
      setItems(updated);
      setEditIndex(null);
    } else {
      setItems((prev) => [...prev, value]);
    }
    setInput("");
  };

  const handleEdit = (i) => {
    setInput(items[i]);
    setEditIndex(i);
  };

  const handleDelete = (i) => {
    setItems(items.filter((_, idx) => idx !== i));
    if (editIndex === i) setEditIndex(null);
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-gray-100 rounded-xl shadow-lg space-y-4">
      <h1 className="text-2xl font-bold text-center">CRUD with Components</h1>

      {/* Input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 p-2 border rounded-lg"
          placeholder="Enter text..."
        />
        <button
          onClick={handleSubmit}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      {/* List */}
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li
            key={index}
            className="flex justify-between items-center bg-white p-2 rounded-lg shadow"
          >
            <span>{item}</span>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(index)}
                className="px-2 py-1 bg-yellow-500 text-white rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(index)}
                className="px-2 py-1 bg-red-500 text-white rounded"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Extra Components */}
      {input && (
        <div className="mt-4 space-y-2">
          <CapitalizeText text={input} />
          <WordCount text={input} />
        </div>
      )}
    </div>
  );
}
