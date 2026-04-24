import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaWallet, FaCalendarAlt, FaTag } from "react-icons/fa";

export default function GetData() {
    const [data, setData] = useState([]);

    useEffect(() => {
        loadExpenses();
    }, []);

    async function loadExpenses() {
        try {
            const response = await axios.get("http://localhost:3001/lao");
            setData(response.data.get_data || []);
            console.log(response.data.get_data);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div
            className="min-vh-100 py-5"
            style={{
                background:
                    "linear-gradient(135deg, #eff6ff 0%, #f8fafc 45%, #e0f2fe 100%)",
            }}
        >
            <div className="container">
                <div className="row justify-content-center mb-4">
                    <div className="col-lg-10">
                        <div className="card border-0 shadow-sm rounded-4">
                            <div className="card-body p-4 p-md-5 d-md-flex justify-content-between align-items-center">
                                <div>
                                    <div className="d-inline-flex align-items-center gap-2 text-primary fw-semibold mb-2">
                                        <FaWallet />
                                        Expense Dashboard
                                    </div>
                                    <h2 className="fw-bold mb-2">Expense History</h2>
                                    <p className="text-muted mb-0">
                                        View all your saved expenses in one clean and organized
                                        layout.
                                    </p>
                                </div>
                                <div className="mt-3 mt-md-0">
                                    <span className="badge bg-primary-subtle text-primary fs-6 px-3 py-2 rounded-pill">
                                        Total Records: {data.length}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row g-4 justify-content-center">
                    {data.length > 0 ? (
                        data.map((item, index) => (
                            <div className="col-md-6 col-xl-4" key={item._id || index}>
                                <div className="card border-0 shadow-sm rounded-4 h-100 overflow-hidden">
                                    <div
                                        className="card-header border-0 text-white p-4"
                                        style={{
                                            background:
                                                "linear-gradient(135deg, #0d6efd 0%, #20c997 100%)",
                                        }}
                                    >
                                        <div className="d-flex justify-content-between align-items-start">
                                            <div>
                                                <h5 className="fw-bold mb-1 text-capitalize">
                                                    {item.title}
                                                </h5>
                                                <div className="small opacity-75 d-flex align-items-center gap-2">
                                                    <FaTag />
                                                    {item.category}
                                                </div>
                                            </div>
                                            <div className="text-end">
                                                <div className="small opacity-75">Amount</div>
                                                <div className="fw-bold fs-4">Rs. {item.amount}</div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="card-body p-4">
                                        <div className="mb-3 d-flex align-items-center gap-2 text-muted">
                                            <FaCalendarAlt />
                                            <span>
                                                {item.date
                                                    ? new Date(item.date).toLocaleDateString()
                                                    : "No date"}
                                            </span>
                                        </div>

                                        <div className="bg-light rounded-4 p-3 h-100">
                                            <p className="text-muted small text-uppercase fw-semibold mb-2">
                                                Note
                                            </p>
                                            <p className="mb-0 text-dark">
                                                {item.note && item.note.trim() ? item.note : "No note added"}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-lg-8">
                            <div className="card border-0 shadow-sm rounded-4">
                                <div className="card-body text-center p-5">
                                    <h4 className="fw-bold text-secondary mb-2">
                                        No expenses found
                                    </h4>
                                    <p className="text-muted mb-0">
                                        Add a new expense and it will appear here.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
