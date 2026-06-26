import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as yup from "yup";

export const SignupForm = () => {
  const [customers, setCustomers] = useState([]);
  const [refreshPage, setRefreshPage] = useState(false);

  // Fetch customers on component mount and when refreshPage changes
  useEffect(() => {
    fetch("/customers")
      .then((res) => res.json())
      .then((data) => {
        setCustomers(data);
      });
  }, [refreshPage]);

  // Validation schema using Yup
  const formSchema = yup.object().shape({
    email: yup.string().email("Invalid email").required("Must enter email"),
    name: yup.string().required("Must enter a name").max(15),
    age: yup
      .number()
      .positive()
      .integer()
      .required("Must enter age")
      .typeError("Please enter an Integer")
      .max(125),
  });

  // Formik hook for form management
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      age: "",
    },
    validationSchema: formSchema,
    onSubmit: (values) => {
      fetch("/customers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values, null, 2),
      }).then((res) => {
        if (res.status === 200) {
          setRefreshPage(!refreshPage);
          formik.resetForm(); // Clear form after successful submission
        }
      });
    },
  });

  return (
    <div>
      <h1>Customer Sign Up Form</h1>
      <form onSubmit={formik.handleSubmit} style={{ margin: "30px" }}>
        <label htmlFor="email">Email Address</label>
        <br />
        <input
          id="email"
          name="email"
          type="email"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.email}
        />
        {formik.touched.email && formik.errors.email && (
          <p style={{ color: "red" }}>{formik.errors.email}</p>
        )}
        
        <label htmlFor="name">Name</label>
        <br />
        <input
          id="name"
          name="name"
          type="text"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.name}
        />
        {formik.touched.name && formik.errors.name && (
          <p style={{ color: "red" }}>{formik.errors.name}</p>
        )}

        <label htmlFor="age">Age</label>
        <br />
        <input
          id="age"
          name="age"
          type="number"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.age}
        />
        {formik.touched.age && formik.errors.age && (
          <p style={{ color: "red" }}>{formik.errors.age}</p>
        )}

        <button type="submit">Submit</button>
      </form>

      <table style={{ padding: "15px", borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid black", padding: "8px" }}>Name</th>
            <th style={{ border: "1px solid black", padding: "8px" }}>Email</th>
            <th style={{ border: "1px solid black", padding: "8px" }}>Age</th>
          </tr>
        </thead>
        <tbody>
          {customers.length === 0 ? (
            <tr>
              <td colSpan="3">No customers yet</td>
            </tr>
          ) : (
            customers.map((customer, i) => (
              <tr key={i}>
                <td style={{ border: "1px solid black", padding: "8px" }}>{customer.name}</td>
                <td style={{ border: "1px solid black", padding: "8px" }}>{customer.email}</td>
                <td style={{ border: "1px solid black", padding: "8px" }}>{customer.age}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};