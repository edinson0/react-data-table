// 1. Importación SIN llaves (Default import)
import DataTable from "react-data-table-component";
import { useEffect, useState } from "react";

function App() {

  console.log("CONTENIDO DE DATATABLE:", DataTable);

  const columns = [
    {
      name: "Name",
      selector: (row) => row.name,
      sortable: true,
    },
    {
      name: "Lastname",
      selector: (row) => row.lastname,
      sortable: true,
    },
    {
      name: "Age",
      selector: (row) => row.age,
      sortable: true,
    },
  ];

  const data = [
    {
      name: "John",
      lastname: "Doe",
      age: 25,
    },
    {
      name: "Jane",
      lastname: "Doe",
      age: 24,
    },
    {
      name: "Edinson",
      lastname: "Smith",
      age: 30,
    },
    {
      name: "Maria",
      lastname: "Smith",
      age: 28,
    },
    {
      name: "Gregory",
      lastname: "Johnson",
      age: 35,
    },
  ];

  const [records, setRecords] = useState(data);

  useEffect(() => {
    setTimeout(() => setRecords(data), 1000);
  }, []);

  const handleChange = (e) => {
    const filteredRecords = data.filter(record => {
      return record.name.toLowerCase().includes(e.target.value.toLowerCase());
    });
    setRecords(filteredRecords);
  }

  return (
    <div>

      <input type="text" onChange={handleChange} />

      <DataTable.default 
        title="User List"
        columns={columns} 
        data={records} 
        selectableRows
        pagination
        paginationPerPage={10}
        onSelectedRowsChange={(data) => console.log("Selected Rows: ", data)}
        fixedHeader
      />
    </div>
  );
}
export default App;