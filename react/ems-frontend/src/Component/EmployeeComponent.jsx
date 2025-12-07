import React, { useState, useEffect } from 'react';
import EmployeeService from "../Service/EmployeeService.js";
import { useNavigate, useParams } from 'react-router-dom';

const EmployeeComponent = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [errors, setErrors] = useState({ firstName: '', lastName: '', email: '' });
    const { id } = useParams();

    const navigate = useNavigate();

    useEffect(() => {
        if (id) {
            EmployeeService.getEmployeeById(id)
                .then((response) => {
                    setFirstName(response.data.firstName);
                    setLastName(response.data.lastName);
                    setEmail(response.data.email);
                })
                .catch((error) => console.log("Error fetching employee:", error));
        }
    }, [id]);


    const validateForm = () => {
        let valid = true;
        const newErrors = { firstName: '', lastName: '', email: '' };

        if (!firstName) {
            newErrors.firstName = 'First Name is required';
            valid = false;
        }
        if (!lastName) {
            newErrors.lastName = 'Last Name is required';
            valid = false;
        }
        if (!email) {
            newErrors.email = 'Email is required';
            valid = false;
        }

        setErrors(newErrors);
        return valid;
    };

    const saveOrUpdateEmployee = (e) => {
        e.preventDefault();

        const employee = { firstName, lastName, email };

        if (!validateForm()) return;

        if (id) {
            EmployeeService.updateEmployee(employee, id)
                .then((response) => {
                    console.log("Employee updated successfully", response.data);
                    navigate("/employees");
                })
                .catch((error) => console.log("Something went wrong", error));
        } else {
            EmployeeService.createEmployee(employee)
                .then((response) => {
                    console.log("Employee saved successfully", response.data);
                    navigate("/employees");
                })
                .catch((error) => console.log("Something went wrong", error));
        }
    };

    const pageTitle = () => {
        return id ? <h2 className="text-center mt-3">Update Employee</h2> :
            <h2 className="text-center mt-3">Add Employee</h2>;
    };

    return (
        <div className="container">
            <div className="row">
                <div className='card'>
                    {pageTitle()}
                    <div className="card-body">
                        <form onSubmit={saveOrUpdateEmployee}>
                            <div className="form-group mb-2">
                                <label className="form-label">First Name:</label>
                                <input
                                    type='text'
                                    placeholder='Enter Employee First Name'
                                    value={firstName}
                                    className='form-control'
                                    onChange={(e) => setFirstName(e.target.value)}
                                />
                                {errors.firstName && <div className="text-danger">{errors.firstName}</div>}
                            </div>
                            <div className="form-group mb-2">
                                <label className="form-label">Last Name:</label>
                                <input
                                    type='text'
                                    placeholder='Enter Employee Last Name'
                                    value={lastName}
                                    className='form-control'
                                    onChange={(e) => setLastName(e.target.value)}
                                />
                                {errors.lastName && <div className="text-danger">{errors.lastName}</div>}
                            </div>
                            <div className="form-group mb-2">
                                <label className="form-label">Email Id:</label>
                                <input
                                    type='email'
                                    placeholder='Enter Employee Email Id'
                                    value={email}
                                    className='form-control'
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                {errors.email && <div className="text-danger">{errors.email}</div>}
                            </div>

                            <button className="btn btn-success" type="submit">Save</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmployeeComponent;
