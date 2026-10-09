import React from "react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Director",
      company: "Brand Studio",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
      rating: 5,
      status: "Active",
      text: "The product quality and support exceeded our expectations. The team was responsive, thoughtful, and genuinely invested in our success.",
    },
    {
      name: "Michael Chen",
      role: "Operations Manager",
      company: "Northwind Labs",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
      rating: 4,
      status: "Inactive",
      text: "A smooth onboarding process and a clean UI made the workflow faster across our team. Highly recommended for growing businesses.",
    },
    {
      name: "Emma Wilson",
      role: "Creative Lead",
      company: "Aster Studio",
      image:
        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
      rating: 5,
      status: "Active",
      text: "Everything feels polished, intuitive, and easy to scale. The dashboard finally gives our team a better way to manage partner work.",
    },
  ];

  return (
    <main className="mx-auto max-w-7xl bg-white p-4 md:p-6">
      <div className="space-y-6 p-1">

        {/* Cards Grid */}
        <div className="grid gap-6 xl:grid-cols-3">

          {testimonials.map((item, index) => (
            <div
              key={index}
              className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm"
            >

              {/* User Info */}
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 rounded-full object-cover"
                />

                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {item.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {item.role}
                  </p>

                  <p className="text-sm text-blue-600">
                    {item.company}
                  </p>
                </div>
              </div>

              {/* Rating */}
              <div className="mt-4 flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={
                      star <= item.rating
                        ? "text-yellow-500"
                        : "text-gray-300"
                    }
                  >
                    ★
                  </span>
                ))}
              </div>

              {/* Description */}
              <p className="mt-4 text-sm leading-7 text-gray-600">
                “{item.text}”
              </p>

              {/* Bottom */}
              <div className="mt-5 flex items-center justify-between gap-4 border-t border-gray-200 pt-4">

                {/* Status */}
                <span
                  className={
                    item.status === "Active"
                      ? "inline-flex rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-600"
                      : "inline-flex rounded-full bg-yellow-50 px-2.5 py-1 text-xs font-medium text-yellow-600"
                  }
                >
                  {item.status}
                </span>

                {/* Buttons */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="rounded-md border border-gray-200 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="rounded-md border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-100"
                  >
                    Delete
                  </button>
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </main>
  );
}