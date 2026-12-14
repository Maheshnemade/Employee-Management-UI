import { useState, useEffect } from "react";
import { EmployeeService } from "../Services/EmployeeService";
import { useNavigate, useParams } from "react-router-dom";

const EmployeeComponent = () => {
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [error, setError] = useState<{
    firstName: string;
    lastName: string;
    email: string;
  }>({
    firstName: '',
    lastName: '',
    email: ''
  });

  const navigator = useNavigate();
  const { id } = useParams();
  useEffect(() => {
    if (id) {
      EmployeeService.getEmployeeById(Number(id)).then((response) => {
        const { firstName, lastName, email } = response.data;
        setFirstName(firstName);
        setLastName(lastName);
        setEmail(email);
      }).catch((error) => {
        console.error("Error fetching employee:", error);
      });
    }
  }, [id]);

  function saveOrUpdateEmployee(e: React.SyntheticEvent<HTMLFormElement>) {
  e.preventDefault();

  if (!validateForm()) {
    return;
  }
 
  const employee = { firstName, lastName, email };

  if (id) {
    EmployeeService.updateEmployee(Number(id), employee)
      .then((response) => {
        console.log("Employee updated successfully:", response.data);
        navigator("/employees/all");
      })
      .catch((error) => {
        console.error("Error updating employee:", error);
      });
  } else {
    EmployeeService.createEmployee(employee)
      .then((response) => {
        console.log("Employee created successfully:", response.data);
        navigator("/employees/all");
      })
      .catch((error) => {
        console.error("Error creating employee:", error);
      });
  }
}

  function validateForm() {
    let isValid = true;
    const errorsCopy = { ...error };

    if (!firstName.trim()) {
      errorsCopy.firstName = "First name is required";
      isValid = false;
    } else {
      errorsCopy.firstName = "";
    }

    if (!lastName.trim()) {
      errorsCopy.lastName = "Last name is required";
      isValid = false;
    } else {
      errorsCopy.lastName = "";
    }

    if (!email.trim()) {
      errorsCopy.email = "Email is required";
      isValid = false;
    } else {
      errorsCopy.email = "";
    }

    setError(errorsCopy);
    return isValid;
  }

  function pageTitle(){
    if(id){
      return <h2 className="text-center">Update Employee</h2>
    }
    else{
      return <h2 className="text-center">Add Employee</h2>
    }
  }

  return (
    <div className="container">
        <br />
      <div className="row">
        <div className="card col-md-6 offset-md-3 offset-md-3">
          <div className="card-body">
            {pageTitle()}
            <form onSubmit={saveOrUpdateEmployee}>
              <div className="form-group">
                <label>First Name:</label>
                <input
                  type="text"
                  placeholder="First Name"
                  className="form-control"
                  value={firstName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>)=> setFirstName(e.target.value)}
                />
                {error.firstName && (
                    <div className="text-danger">{error.firstName}</div>
                )}
              </div>

              <div className="form-group">
                <label>Last Name:</label>
                <input
                  type="text"
                  placeholder="Last Name"
                  className="form-control"
                  value={lastName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLastName(e.target.value)}
                />
                {error.lastName && (
                    <div className="text-danger">{error.lastName}</div>
                )}
              </div>

              <div className="form-group">
                <label>Email:</label>
                <input
                  type="email"
                  placeholder="Email"
                  className="form-control"
                  value={email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                />
                {error.email && (
                    <div className="text-danger">{error.email}</div>
                )}
              </div>

              <button type="submit" className="btn btn-success mt-2">
                Submit
              </button>
              <br />
             <button
                type="button"
                className="btn btn-secondary mt-2"
                onClick={() => navigator("/employees/all")}
>
                Cancel
                </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeComponent;
