import { useEffect, useState } from "react";

function DataForm({ addRecord, editData, updateRecord }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (editData) {
      setName(editData.name);
      setEmail(editData.email);
    }
  }, [editData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editData) {
      updateRecord({ ...editData, name, email });
    } else {
      addRecord({ name, email });
    }

    setName("");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit} className="card p-3 mb-4">
      <input
        className="form-control mb-2"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        className="form-control mb-2"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <button className="btn btn-primary">
        {editData ? "Update" : "Add"}
      </button>
    </form>
  );
}

export default DataForm;