import React, { useEffect, useState } from "react";
import { Table, Button, Modal, Form, Container } from "react-bootstrap";

const Employeedata = "http://localhost:3001/employees";

const EmployeeTable = () => {
  const [employees, setEmployees] = useState([]);
  const [show, setShow] = useState(false);
  const [formData, setFormData] = useState({ name: "", designation: "", email: "", department: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetch(Employeedata)
      .then(res => res.json())
      .then(data => setEmployees(data));
  }, []);

  const handleShow = (employee = null) => {
    if (employee) {
      setFormData(employee);
      setEditingId(employee.id);
    } else {
      setFormData({ name: "", designation: "", email: "", department: "" });
      setEditingId(null);
    }
    setShow(true);
  };

  const handleClose = () => setShow(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const method = editingId ? "PUT" : "POST";
    const updatedemployeedata = editingId ? `${Employeedata}/${editingId}` : Employeedata;

    fetch(updatedemployeedata, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then(() => {
        fetch(Employeedata)
          .then(res => res.json())
          .then(data => setEmployees(data));
        handleClose();
      });
  };

  const handleDelete = (id) => {
    fetch(`${Employeedata}/${id}`, { method: "DELETE" })
      .then(() => {
        setEmployees(employees.filter(emp => emp.id !== id));
      });
  };

  return (
    <Container className="mt-5">
      <h2>Employee List</h2>
      <Button variant="primary" onClick={() => handleShow()}>Add Employee</Button>
      <Table striped bordered hover className="mt-3">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Designation</th>
            <th>Email</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>{emp.designation}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>
              <td>
                <Button variant="warning" size="sm" onClick={() => handleShow(emp)}>Edit</Button>{" "}
                <Button variant="danger" size="sm" onClick={() => handleDelete(emp.id)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{editingId ? "Edit Employee" : "Add Employee"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            {["name", "designation", "email", "department"].map(field => (
              <Form.Group key={field} className="mb-3">
                <Form.Label>{field.charAt(0).toUpperCase() + field.slice(1)}</Form.Label>
                <Form.Control
                  type="text"
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  placeholder={`Enter ${field}`}
                />
              </Form.Group>
            ))}
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>Cancel</Button>
          <Button variant="success" onClick={handleSubmit}>Save</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default EmployeeTable;