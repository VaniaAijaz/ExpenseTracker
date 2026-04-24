import axios from "axios";
import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
import {
  FaWallet,
  FaTag,
  FaMoneyBillWave,
  FaCalendarAlt,
  FaStickyNote,
  FaLayerGroup,
} from "react-icons/fa";

const categories = [
  "Food",
  "Travel",
  "Bills",
  "Shopping",
  "Groceries",
  "Health",
  "Education",
  "Entertainment",
  "Salary",
  "Other",
];

export default function Form() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    if (!title || !amount || !category || !date) {
      toast.error("All fields are required except note", {
  icon: "⚠️",
});
      return;
    }

    if (Number(amount) <= 0) {
     toast.error("Amount must be greater than 0", {
  icon: "⚠️",
});
      return;
    }

    try {
      const response = await axios.post("http://localhost:3001/jao", {
        title,
        amount,
        category,
        date,
        note,
      });

     toast.success(response?.data?.msg || "Expense added successfully", {
  icon: "✅",
});

      setTitle("");
      setAmount("");
      setCategory("");
      setDate("");
      setNote("");
    } catch (error) {
     toast.error(error.response?.data?.msg || "Something went wrong", {
  icon: "❌",
});
    }
  }

  return (
    <div
      className="min-vh-100 py-5"
      style={{
        background:
          "linear-gradient(135deg, #0f172a 0%, #111827 45%, #1d4ed8 100%)",
      }}
    >
      <ToastContainer
  position="top-right"
  autoClose={2500}
  hideProgressBar={false}
  newestOnTop
  closeOnClick
  pauseOnHover
  draggable
  theme="colored"
  toastClassName="rounded-4 shadow border-0"
  bodyClassName="fw-semibold"
  progressClassName="bg-white"
/>

      <div className="container">
        <div className="row justify-content-center align-items-center g-4">
          <div className="col-lg-6">
            <div
              className="text-white p-4 p-md-5 rounded-4 shadow-lg h-100"
              style={{
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              <div className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill mb-4 bg-light bg-opacity-10 border border-light border-opacity-25">
                <FaWallet className="text-warning" />
                <span className="fw-semibold">Smart Expense Tracker</span>
              </div>

              <h1 className="display-5 fw-bold mb-3">
                Track every rupee with a smarter expense form
              </h1>

              <p className="text-light opacity-75 fs-5 mb-4">
                Add and organize your daily spending with a clean dashboard-style
                form built for a real expense tracker experience.
              </p>

              <div className="row g-3 mt-2">
                <div className="col-sm-6">
                  <div className="card border-0 rounded-4 h-100 bg-white bg-opacity-10 text-white shadow-sm">
                    <div className="card-body">
                      <h5 className="fw-bold">Fast Entry</h5>
                      <p className="mb-0 text-light opacity-75">
                        Add title, amount, category and date in seconds.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="col-sm-6">
                  <div className="card border-0 rounded-4 h-100 bg-white bg-opacity-10 text-white shadow-sm">
                    <div className="card-body">
                      <h5 className="fw-bold">Better Tracking</h5>
                      <p className="mb-0 text-light opacity-75">
                        Keep spending grouped for history and reporting screens.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div
              className="card border-0 rounded-4 shadow-lg overflow-hidden"
              style={{
                background: "rgba(255,255,255,0.96)",
                backdropFilter: "blur(12px)",
              }}
            >
              <div
                className="px-4 px-md-5 pt-4 pt-md-5 pb-3 text-white"
                style={{
                  background:
                    "linear-gradient(135deg, #0d6efd 0%, #20c997 100%)",
                }}
              >
                <div className="d-flex align-items-center gap-2 mb-2">
                  <div
                    className="d-flex align-items-center justify-content-center rounded-circle bg-white bg-opacity-25"
                    style={{ width: "42px", height: "42px" }}
                  >
                    <FaLayerGroup />
                  </div>
                  <div>
                    <p className="mb-0 small text-uppercase fw-semibold">
                      New Entry
                    </p>
                    <h3 className="mb-0 fw-bold">Add Expense</h3>
                  </div>
                </div>
                <p className="mb-0 text-white text-opacity-75 small">
                  Fill in the details below to save a new transaction.
                </p>
              </div>

              <div className="card-body p-4 p-md-5">
                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label className="form-label fw-semibold text-dark">
                      Title
                    </label>
                    <div className="input-group shadow-sm">
                      <span
                        className="input-group-text border-0"
                        style={{ backgroundColor: "#eef4ff" }}
                      >
                        <FaTag className="text-primary" />
                      </span>
                      <input
                        type="text"
                        placeholder="Enter expense title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="form-control form-control-lg border-0"
                        style={{ backgroundColor: "#f8fbff" }}
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold text-dark">
                      Amount
                    </label>
                    <div className="input-group shadow-sm">
                      <span
                        className="input-group-text border-0"
                        style={{ backgroundColor: "#eefbf6" }}
                      >
                        <FaMoneyBillWave className="text-success" />
                      </span>
                      <input
                        type="number"
                        placeholder="Enter amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="form-control form-control-lg border-0"
                        style={{ backgroundColor: "#f8fffc" }}
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold text-dark">
                      Category
                    </label>
                    <div className="shadow-sm rounded-3">
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="form-select form-select-lg border-0"
                        style={{ backgroundColor: "#f8f9fc" }}
                      >
                        <option value="">Select category</option>
                        {categories.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold text-dark">
                      Date
                    </label>
                    <div className="input-group shadow-sm">
                      <span
                        className="input-group-text border-0"
                        style={{ backgroundColor: "#fff4ee" }}
                      >
                        <FaCalendarAlt className="text-warning" />
                      </span>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="form-control form-control-lg border-0"
                        style={{ backgroundColor: "#fffdf9" }}
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold text-dark">
                      Note
                    </label>
                    <div className="input-group shadow-sm">
                      <span
                        className="input-group-text border-0 align-items-start pt-3"
                        style={{ backgroundColor: "#f4f4ff" }}
                      >
                        <FaStickyNote className="text-secondary" />
                      </span>
                      <textarea
                        rows="4"
                        placeholder="Add a short note"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        className="form-control border-0"
                        style={{
                          backgroundColor: "#fcfcff",
                          resize: "none",
                        }}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-lg w-100 fw-semibold rounded-3 text-white shadow"
                    style={{
                      background:
                        "linear-gradient(90deg, #0d6efd 0%, #20c997 100%)",
                      border: "none",
                      padding: "14px 20px",
                    }}
                  >
                    Save Expense
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
