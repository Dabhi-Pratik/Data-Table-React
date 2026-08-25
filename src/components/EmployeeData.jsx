import React, { useState } from "react";
import "./EmployeeData.css";
const employees = [
  {
    id: 1,
    name: "Rahul",
    department: "IT",
    position: "Developer",
    salary: 30000,
  },
  {
    id: 2,
    name: "Priya",
    department: "HR",
    position: "Manager",
    salary: 45000,
  },
  {
    id: 3,
    name: "Amit",
    department: "Finance",
    position: "Accountant",
    salary: 35000,
  },
  {
    id: 4,
    name: "Neha",
    department: "IT",
    position: "Designer",
    salary: 32000,
  },
  {
    id: 5,
    name: "Karan",
    department: "Marketing",
    position: "Executive",
    salary: 28000,
  },
  {
    id: 6,
    name: "Pooja",
    department: "HR",
    position: "Recruiter",
    salary: 30000,
  },
  {
    id: 7,
    name: "Vivek",
    department: "IT",
    position: "Tester",
    salary: 27000,
  },
  {
    id: 8,
    name: "Anjali",
    department: "Finance",
    position: "Analyst",
    salary: 38000,
  },
  {
    id: 9,
    name: "Rohan",
    department: "Marketing",
    position: "Manager",
    salary: 42000,
  },
  {
    id: 10,
    name: "Meera",
    department: "IT",
    position: "Developer",
    salary: 40000,
  },
  {
    id: 11,
    name: "Arjun",
    department: "IT",
    position: "Backend Developer",
    salary: 36000,
  },
  {
    id: 12,
    name: "Kavita",
    department: "HR",
    position: "HR Executive",
    salary: 32000,
  },
  {
    id: 13,
    name: "Nikhil",
    department: "Finance",
    position: "Financial Analyst",
    salary: 41000,
  },
  {
    id: 14,
    name: "Sneha",
    department: "Marketing",
    position: "Content Writer",
    salary: 29000,
  },
  {
    id: 15,
    name: "Harsh",
    department: "IT",
    position: "Frontend Developer",
    salary: 38000,
  },
  {
    id: 16,
    name: "Divya",
    department: "Finance",
    position: "Accountant",
    salary: 34000,
  },
  {
    id: 17,
    name: "Yash",
    department: "HR",
    position: "Recruiter",
    salary: 31000,
  },
  {
    id: 18,
    name: "Komal",
    department: "Marketing",
    position: "SEO Executive",
    salary: 30000,
  },
  {
    id: 19,
    name: "Jay",
    department: "IT",
    position: "Software Tester",
    salary: 33000,
  },
  {
    id: 20,
    name: "Riya",
    department: "Finance",
    position: "Manager",
    salary: 48000,
  },
  {
    id: 21,
    name: "Dev",
    department: "IT",
    position: "Developer",
    salary: 43000,
  },
  {
    id: 22,
    name: "Isha",
    department: "HR",
    position: "HR Manager",
    salary: 46000,
  },
  {
    id: 23,
    name: "Manish",
    department: "Marketing",
    position: "Marketing Manager",
    salary: 44000,
  },
  {
    id: 24,
    name: "Simran",
    department: "Finance",
    position: "Accountant",
    salary: 36000,
  },
  {
    id: 25,
    name: "Akash",
    department: "IT",
    position: "DevOps Engineer",
    salary: 45000,
  },
];

const EmployeeData = () => {
  const [empQuery, setEmpQuery] = useState({
    name: "",
    department: "",
    position: "",
    sort: "",
  });

  const handleChange = (field, e) => {
    setEmpQuery((prev) => {
      return {
        ...prev,
        [field]: e.target.value,
      };
    });
  };

  const filterEmp = employees.filter((e) => {
    const matchName = e.name
      .toLowerCase()
      .includes(empQuery.name.toLowerCase());

    const matchDept = e.department
      .toLowerCase()
      .includes(empQuery.department.toLowerCase());

    const matchPosition = e.position
      .toLowerCase()
      .includes(empQuery.position.toLowerCase());

    return matchName && matchDept && matchPosition;
  });

  const sortEmp = [...filterEmp].sort((a, b) => {
    if (empQuery.sort === "asc") {
      return a.id - b.id;
    }

    if (empQuery.sort === "dsc") {
      return b.id - a.id;
    }

    if (empQuery.sort === "salaryAsc") {
      return Number(a.salary) - Number(b.salary);
    }

    if (empQuery.sort === "salaryDsc") {
      return Number(b.salary) - Number(a.salary);
    }
  });

  return (
    <div className="employee-container">
      <h1>Employee Data</h1>

      <div className="search-box">
        <div>
          <label htmlFor="name">Search By Name</label>
          <input
            id="name"
            type="text"
            value={empQuery.name}
            placeholder="Enter Name"
            onChange={(e) => handleChange("name", e)}
          />
        </div>

        <div>
          <label htmlFor="department">Search By Department</label>
          <input
            id="department"
            type="text"
            value={empQuery.department}
            placeholder="Enter Department"
            onChange={(e) => handleChange("department", e)}
          />
        </div>

        <div>
          <label htmlFor="position">Search By Position</label>
          <input
            id="position"
            type="text"
            value={empQuery.position}
            placeholder="Enter Position"
            onChange={(e) => handleChange("position", e)}
          />
        </div>

        <div>
          <label htmlFor="sort">Sort By</label>
          <select
            id="sort"
            value={empQuery.sort}
            onChange={(e) => handleChange("sort", e)}
          >
            <option value="asc">ID Ascending</option>
            <option value="dsc">ID Descending</option>
            <option value="salaryAsc">Salary Ascending</option>
            <option value="salaryDsc">Salary Descending</option>
          </select>
        </div>
      </div>

      {sortEmp.length > 0 ? (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Department</th>
                <th>Position</th>
                <th>Salary</th>
              </tr>
            </thead>

            <tbody>
              {sortEmp.map((e, index) => (
                <tr key={e.id}>
                  <td>{index + 1}</td>
                  <td>{e.name}</td>
                  <td>{e.department}</td>
                  <td>{e.position}</td>
                  <td>₹{e.salary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <h2 className="no-data">Data not Found</h2>
      )}
    </div>
  );
};

export default EmployeeData;
