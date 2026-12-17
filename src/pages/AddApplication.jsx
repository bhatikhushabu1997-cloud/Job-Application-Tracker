
import React, { useContext, useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { FaArrowLeft, FaSave } from "react-icons/fa";
import { toast } from "react-toastify";

import { Cartcontext } from "../context/MainContext";
import FormField from "../common/FormField";

const blank = {
    company: "",
    role: "",
    status: "Applied",
    appliedDate: "",
    salary: "",
    location: "",
    jobType: "",
    jobUrl: "",
    notes: "",
    interviewDate: "",
};

export default function AddApplication() {
    const { id } = useParams();

    const {
        applications,
        addApplication,
        updateApplication
    } = useContext(Cartcontext);

    const [form, setForm] = useState(blank);
    const [error, setError] = useState("");
    const [redirect, setRedirect] = useState(false);

    const isEdit = Boolean(id);

    // Get application data for editing
    useEffect(() => {
        if (!id) {
            setForm(blank);
            setError("");
            return;
        }

        const item = applications.find(
            (app) => String(app.id) === String(id)
        );

        if (!item) {
            setError("Application not found.");
            return;
        }

        setForm({
            ...blank,
            ...item,
            notes: Array.isArray(item.notes)
                ? item.notes.map((n) => n.text).join("\n")
                : item.notes || "",
        });

        setError("");
    }, [id, applications]);

    // Handle input changes
    const change = (e) => {
        const { name, value } = e.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // Handle form submission
    const submit = (e) => {
        e.preventDefault();
        setError("");

        if (!form.company.trim() || !form.role.trim()) {
            const errorMessage = "Company and job role are required.";

            setError(errorMessage);

            toast.error(errorMessage, {
                position: "top-right",
                autoClose: 3000,
                theme: "colored",
            });

            return;
        }

        const data = {
            ...form,
            company: form.company.trim(),
            role: form.role.trim(),
            salary: form.salary.trim(),
            location: form.location.trim(),
            jobUrl: form.jobUrl.trim(),
            jobType: form.jobType,
        };

        if (isEdit) {
            const old = applications.find(
                (item) => String(item.id) === String(id)
            );

            if (!old) {
                const errorMessage = "Application not found.";

                setError(errorMessage);

                toast.error(errorMessage, {
                    position: "top-right",
                    autoClose: 3000,
                    theme: "colored",
                });

                return;
            }

            const oldNotes = Array.isArray(old.notes)
                ? old.notes
                : [];

            const notes = form.notes.trim()
                ? [
                    {
                        id: oldNotes[0]?.id || crypto.randomUUID(),
                        text: form.notes.trim(),
                        date: new Date().toISOString(),
                    },
                ]
                : [];

            updateApplication(id, { ...data, notes });

            toast.success("Application updated successfully!", {
                position: "top-right",
                autoClose: 2500,
                theme: "colored",
            });

        } else {
            addApplication(data);

            toast.success("Application saved successfully!", {
                position: "top-right",
                autoClose: 2500,
                theme: "colored",
            });
        }

        // Redirect after saving
        setRedirect(true);
    };

    // Redirect after successful save
    if (redirect) {
        return <Navigate to="/applications" replace />;
    }

    return (
        <div className="space-y-6">

            {/* Page Header */}
            <div>
                <Link
                    to="/applications"
                    className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-800"
                >
                    <FaArrowLeft />
                    Back to Applications
                </Link>

                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {isEdit ? "Edit Application" : "Add Application"}
                </h1>

                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                    Keep all your job application details in one place.
                </p>
            </div>

            {/* Error Message */}
            {error && (
                <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300">
                    {error}
                </p>
            )}

            {/* Application Form */}
            <form
                onSubmit={submit}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900"
            >

                {/* Form Header */}
                <div className="border-b border-slate-200 p-5 sm:p-6 dark:border-slate-700">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                        Application Information
                    </h2>

                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        Fields marked with * are required.
                    </p>
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-6">

                    <FormField
                        label="Company"
                        name="company"
                        value={form.company}
                        onChange={change}
                        placeholder="e.g. Google"
                        required
                    />

                    <FormField
                        label="Job Role"
                        name="role"
                        value={form.role}
                        onChange={change}
                        placeholder="e.g. Frontend Developer"
                        required
                    />

                    <FormField
                        label="Status"
                        name="status"
                        value={form.status}
                        onChange={change}
                        options={["Applied", "Interview", "Offer", "Rejected"]}
                    />

                    <FormField
                        label="Applied Date"
                        name="appliedDate"
                        type="date"
                        value={form.appliedDate}
                        onChange={change}
                    />

                    <FormField
                        label="Salary Range"
                        name="salary"
                        value={form.salary}
                        onChange={change}
                        placeholder="e.g. ₹6 - ₹8 LPA"
                    />

                    <FormField
                        label="Location"
                        name="location"
                        value={form.location}
                        onChange={change}
                        placeholder="e.g. Jaipur / Remote"
                    />

                    <FormField
                        label="Job Type"
                        name="jobType"
                        value={form.jobType}
                        onChange={change}
                        options={[
                            "Full Time",
                            "Part Time",
                            "Internship",
                            "Contract",
                            "Remote",
                        ]}
                    />

                    <FormField
                        label="Interview Date"
                        name="interviewDate"
                        type="date"
                        value={form.interviewDate}
                        onChange={change}
                    />

                    <div className="sm:col-span-2">
                        <FormField
                            label="Job URL"
                            name="jobUrl"
                            type="url"
                            value={form.jobUrl}
                            onChange={change}
                            placeholder="https://example.com/job"
                        />
                    </div>

                    <div className="sm:col-span-2">
                        <FormField
                            label="Notes"
                            name="notes"
                            value={form.notes}
                            onChange={change}
                            rows={5}
                            placeholder="Add important details, follow-ups or interview notes..."
                        />
                    </div>

                </div>

                {/* Form Footer */}
                <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-200 bg-slate-50 p-5 sm:flex-row sm:p-6 dark:border-slate-700 dark:bg-slate-800/60">

                    <Link
                        to="/applications"
                        className="rounded-xl border border-slate-300 px-5 py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                        Cancel
                    </Link>

                    <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700 active:scale-[0.98] dark:shadow-none"
                    >
                        <FaSave />
                        {isEdit ? "Update Application" : "Save Application"}
                    </button>

                </div>
            </form>
        </div>
    );
}
