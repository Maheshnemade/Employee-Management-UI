import {useState, useEffect} from 'react'
import { EmployeeService } from '../Services/EmployeeService';
import {useNavigate} from 'react-router-dom'

type Employee = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
}; 

const ListEmpComponent = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);

  const navigator = useNavigate();

  useEffect(() => {
    EmployeeService.getEmployees().then((response) => {
      setEmployees(response.data);
    }).catch((error) => {
      console.error('Error fetching employees:', error);
    }); 
  }, []);

  function addNewEmployee() {
    // Logic to add a new employee
    navigator('/employees/create');
  }

  function updateEmployee(id: number) {
    // Logic to update an employee
    navigator(`/employees/update/${id}`);
  }

function deleteEmployee(id: number) {

const confirmDelete = window.confirm(
"Are you sure you want to delete this employee?"
);

if (!confirmDelete) {
return;
}

EmployeeService.deleteEmployee(id)
  .then(() => {
  alert("Employee deleted successfully!");

  return EmployeeService.getEmployees();
})
  .then((response) => {
  setEmployees(response.data);
})
.catch((error) => {
  console.error("Error deleting employee:", error);
  alert("Failed to delete employee!");
});

}

  return (
  <div className="container">
    <h2 className="text-center page-title">
      List Of Employees
    </h2>

    <button
      className="btn btn-primary mb-3"
      onClick={addNewEmployee}
    >
      Add Employee
    </button>

    {/* Responsive table wrapper */}
    <div className="employee-table-wrapper">
      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.firstName}</td>
              <td>{employee.lastName}</td>
              <td>{employee.email}</td>

              <td>
                <div className="employee-actions">
                  <button
                    className="btn btn-info"
                    onClick={() => updateEmployee(employee.id)}
                  >
                    Update
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={() => deleteEmployee(employee.id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div style={{ height: "20px" }}></div>
  </div>
  )
}

export default ListEmpComponent