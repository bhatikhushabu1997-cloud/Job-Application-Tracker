
import React, { createContext, useEffect, useState } from "react";

export const Cartcontext = createContext();

export default function MainContext({ children }) {

  // Applications
  const [applications, setApplications] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("job_tracker_applications")) || [];
    } catch {
      return [];
    }
  });

  // Saved Jobs
  const [savedJobs, setSavedJobs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("job_tracker_saved_jobs")) || [];
    } catch {
      return [];
    }
  });

  // User
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("job_tracker_user")) || null;
    } catch {
      return null;
    }
  });

  // Dark Mode
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("job_tracker_dark_mode")
      ) === true;
    } catch {
      return false;
    }
  });

  // Save Data in LocalStorage
  useEffect(() => {
    localStorage.setItem(
      "job_tracker_applications",
      JSON.stringify(applications)
    );

    localStorage.setItem(
      "job_tracker_saved_jobs",
      JSON.stringify(savedJobs)
    );

    localStorage.setItem(
      "job_tracker_user",
      JSON.stringify(user)
    );
  }, [applications, savedJobs, user]);

  // Dark Mode Apply and Save
  useEffect(() => {
    const root = document.documentElement;

    if (darkMode) {
      root.classList.add("dark");
      root.style.colorScheme = "dark";
    } else {
      root.classList.remove("dark");
      root.style.colorScheme = "light";
    }

    localStorage.setItem(
      "job_tracker_dark_mode",
      JSON.stringify(darkMode)
    );

  }, [darkMode]);

  // Login
  const login = (name, email) => {
    setUser({
      name: name.trim() || "Job Seeker",
      email: email.trim().toLowerCase(),
    });
  };

  // Logout
  const logout = () => {
    setUser(null);
  };

  // Add Application
  const addApplication = (data) => {
    const now = new Date().toISOString();

    const item = {
      ...data,
      id: crypto.randomUUID(),

      notes: data.notes?.trim()
        ? [
            {
              id: crypto.randomUUID(),
              text: data.notes.trim(),
              date: now,
            },
          ]
        : [],

      createdAt: now,
      updatedAt: now,
    };

    setApplications((previous) => [item, ...previous]);

    return item;
  };

  // Update Application
  const updateApplication = (id, data) => {
    setApplications((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              ...data,
              updatedAt: new Date().toISOString(),
            }
          : item
      )
    );
  };

  // Delete Application
  const deleteApplication = (id) => {
    setApplications((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  // Update Application Status
  const updateStatus = (id, status) => {
    updateApplication(id, { status });
  };

  // Add Note
  const addNote = (id, text) => {
    if (!text?.trim()) return;

    const now = new Date().toISOString();

    setApplications((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              notes: [
                ...(item.notes || []),
                {
                  id: crypto.randomUUID(),
                  text: text.trim(),
                  date: now,
                },
              ],
              updatedAt: now,
            }
          : item
      )
    );
  };

  // Save Job
  const saveJob = (job) => {
    if (!job?.id) return false;

    const alreadySaved = savedJobs.some(
      (item) => item.jobId === job.id
    );

    if (alreadySaved) return false;

    setSavedJobs((previous) => [
      {
        jobId: job.id,
        title: job.title || "",
        company: job.company_name || "",
        url: job.url || "",
      },
      ...previous,
    ]);

    // Automatically Add Job to Applications
    addApplication({
      company: job.company_name || "",
      role: job.title || "",
      status: "Applied",
      appliedDate: new Date().toISOString().slice(0, 10),
      salary: job.salary || "",
      location: job.candidate_required_location || "Remote",
      jobType: job.job_type || "",
      jobUrl: job.url || "",
      interviewDate: "",
      notes: "",
    });

    return true;
  };

  // Remove Saved Job
  const removeSavedJob = (jobId) => {
    setSavedJobs((previous) =>
      previous.filter((item) => item.jobId !== jobId)
    );
  };

  // Clear All Data
  const clearAllData = () => {
    setApplications([]);
    setSavedJobs([]);
  };

  return (
    <Cartcontext.Provider
      value={{
        applications,
        setApplications,

        savedJobs,
        setSavedJobs,

        user,
        setUser,

        darkMode,
        setDarkMode,

        login,
        logout,

        addApplication,
        updateApplication,
        deleteApplication,
        updateStatus,
        addNote,

        saveJob,
        removeSavedJob,

        clearAllData,
      }}
    >
      {children}
    </Cartcontext.Provider>
  );
}
