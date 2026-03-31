import { useEffect, useState } from "react";
import DataForm from "./components/DataForm";
import DataList from "./components/DataList";

function App() {
  const [records, setRecords] = useState([]);
  const [editData, setEditData] = useState(null);

  // Load data from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("localbox"));
    if (stored) setRecords(stored);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("localbox", JSON.stringify(records));
  }, [records]);

  const addRecord = (data) => {
    setRecords([...records, { ...data, id: Date.now() }]);
  };

  const deleteRecord = (id) => {
    setRecords(records.filter((r) => r.id !== id));
  };

  const updateRecord = (updated) => {
    setRecords(
      records.map((r) => (r.id === updated.id ? updated : r))
    );
    setEditData(null);
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center fw-bold mb-4">
        Localbox Miner
      </h2>

      <DataForm
        addRecord={addRecord}
        editData={editData}
        updateRecord={updateRecord}
      />

      <DataList
        records={records}
        onDelete={deleteRecord}
        onEdit={setEditData}
      />
    </div>
  );
}

export default App;