import axios from "axios";
import React, { useState } from "react";

export default function AddFAQ() {

  const [FAQ, SetFAQ] = useState([]);
  const handlesubmit = async (e) => {
    e.preventDefault();

    const data = {
      question: e.target.question.value,
      answer: e.target.answer.value,
      category: e.target.category.value,
      order: e.target.order.value
    };

    try {
      const res = await axios.post(
        "http://localhost:5000/api/Faq/create",
        data
      );
      console.log("FAQ Added:", res.data);
      SetFAQ(res.data);
      alert("FAQ Added Successfully");
      e.target.reset();
    }
    catch (error) {
      console.log("Error:", error);
      console.log("Response:", error.response?.data);

      alert("FAQ Add Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-4xl">

        {/* Page Title */}
        <h1 className="mb-6 text-[2.1rem] font-semibold tracking-[-0.04em] text-gray-900">
          Add FAQ
        </h1>

        {/* Form Card */}
        <div className="rounded-[20px] border border-gray-200 bg-gray-50 p-6 shadow-sm">

          <h2 className="mb-6 text-[2rem] font-semibold tracking-[-0.04em] text-gray-900">
            Create a new FAQ item
          </h2>

          <form
            onSubmit={handlesubmit}
            className="space-y-5"
          >

            {/* Question */}
            <label className="block">

              <span className="mb-2 block text-base font-medium text-gray-900">
                Question
              </span>

              <input
                type="text"
                name="question"
                placeholder="Enter your question"
                className="h-14 w-full rounded-xl border border-gray-200 bg-white px-4 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />

            </label>

            {/* Answer */}
            <label className="block">

              <span className="mb-2 block text-base font-medium text-gray-900">
                Answer
              </span>

              <textarea
                name="answer"
                rows="5"
                placeholder="Enter the answer"
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              ></textarea>

            </label>

            {/* Category & Order */}
            <div className="grid gap-5 md:grid-cols-2">

              {/* Category */}
              <label className="block">

                <span className="mb-2 block text-base font-medium text-gray-900">
                  Category
                </span>

                <select
                  name="category"
                  className="h-14 w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 pr-10 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                >
                  <option value="Shipping">Shipping</option>
                  <option value="Returns">Returns</option>
                  <option value="Account">Account</option>
                  <option value="Payments">Payments</option>
                </select>

              </label>

              {/* Order */}
              <label className="block">

                <span className="mb-2 block text-base font-medium text-gray-900">
                  Order
                </span>

                <input
                  type="number"
                  min="1"
                  name="order"
                  placeholder="1"
                  className="h-14 w-full rounded-xl border border-gray-200 bg-white px-4 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />

              </label>

            </div>

            {/* Buttons */}
            <div className="flex items-center justify-end gap-4 pt-2">

              <button
                type="button"
                onClick={(e) => e.target.form.reset()}
                className="inline-flex h-12 w-36 items-center justify-center rounded-xl border border-gray-200 bg-white text-base font-medium text-gray-900 transition hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="inline-flex h-12 w-36 items-center justify-center rounded-xl bg-blue-500 text-base font-medium text-white transition hover:bg-blue-600"
              >
                Save FAQ
              </button>

            </div>

          </form>
        </div>
      </div>
    </div>
  );
}