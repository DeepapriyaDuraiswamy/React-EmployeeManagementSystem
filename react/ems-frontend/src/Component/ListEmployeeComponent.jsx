import React, { useEffect, useState } from "react";
import EmployeeService from "../Service/EmployeeService.js";
import { useNavigate } from "react-router-dom";

const ListEmployeeComponent = () => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        getAllEmployees();
    }, []);

    const getAllEmployees = () => {
        setLoading(true);
        EmployeeService.getEmployees()
            .then((response) => setEmployees(response.data || []))
            .catch((error) => console.log(error));
        setLoading(false);
    };

    const addNewEmployee = () => {
        navigate("/add-employee");
    };

    const updateEmployee = (id) => {
        navigate(`/update-employee/${id}`);
    };

    const deleteEmployee = (id) => {
        EmployeeService.deleteEmployee(id)
            .then((response) => {
                getAllEmployees();
            })
            .catch((error) => console.log(error));
        setLoading(false);
    };

    return (
        <div className="container mt-4">
            <div className="text-center mb-3">
                <h2>Employees List</h2>
                <button className="btn btn-primary mt-2" onClick={addNewEmployee}>
                    Add Employee
                </button>
            </div>
            <div className="row justify-content-center">
                <div className="col-md-10">
                    <table className="table table-striped table-bordered text-center">
                        <thead className="table-dark">
                            <tr>
                                <th>Employee Id</th>
                                <th>Employee First Name</th>
                                <th>Employee Last Name</th>
                                <th>Employee Email Id</th>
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
                                        <button className="btn btn-info" onClick={() => updateEmployee(employee.id)}>Update</button>
                                        <button className="btn btn-danger" onClick={() => deleteEmployee(employee.id)} disabled = {loading}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ListEmployeeComponent;
