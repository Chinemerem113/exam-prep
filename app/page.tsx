


"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { subscribeToAuthChanges } from "@/lib/auth";

const HomePage = () => {
  const router = useRouter();

  const [authReady, setAuthReady] = useState(false);
  const [animationDone, setAnimationDone] = useState(false);
  const [destination, setDestination] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges((user) => {
      if(user) {
        setDestination("./student/dashboard");
      } else {
        const completed = localStorage.getItem("onboardingCompleted");

        setDestination(
          completed === "true" ? "./student/login" : "./splashscreen"
        );
      }

      setAuthReady(true);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (authReady && animationDone && destination) {
      router.replace(destination);
    }
  }, [authReady, animationDone, destination, router]);
  return (
    <main className="min-h-screen w-full bg-white flex items-center justify-center">
      <div className="flex items-center justify-center" onAnimationEnd={() => setAnimationDone(true)}>
          <svg className='w-20 h-20 sm:w-24 sm:h-24 text-[#16834A] animate-logo-pulse fill="currentColor"' width="158" height="159.179" viewBox="0 0 158 159.179" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g>
               <path d="M0 58C0 25.9675 25.9675 0 58 0C90.0325 0 116 25.9675 116 58C116 90.0325 90.0325 116 58 116C25.9675 116 0 90.0325 0 58Z" fill="#EAF5EE" fill-rule="evenodd" transform="translate(20.636 0)" />
               <path d="M0 27C0 27 57 0 57 0L114 27L57 54C57 54 0 27 0 27Z" fill="none" stroke-width="7" stroke="#16834A" stroke-linecap="round" stroke-linejoin="round" transform="translate(21.636 24)" />
               <path d="M0 0C0 0 0 26 0 26C20 41 44 41 64 26C64 26 64 0 64 0" fill="none" stroke-width="7" stroke="#16834A" stroke-linecap="round" stroke-linejoin="round" transform="translate(46.636 65)" />
               <path d="M0 0L0 36" fill="none" stroke-width="7" stroke="#16834A" stroke-linecap="round" stroke-linejoin="round" transform="translate(135.636 51)" />
             </g>
            </svg> 
      </div>
      <style jsx>
        {`
          @keyframes logoPulse 
          {
            0%, 100% {
            transform: scale(0.85);
            opacity: 0;
          }

        50% 
        {
          transform: scale(1);
          opacity: 1;
        }
        }

        .animate-logo-pulse {
        
        animation: logoPulse 1s ease-in-out 5}
        `}
      </style>
    </main>
  )
}

export default HomePage


/*
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
//import { useRouter } from "next/router";
import { subscribeToAuthChanges } from "@/lib/auth";

const HomePage = () => {

  const router = useRouter();

  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges((user) => {

      // Return Authenticated Student

      if (user) {
        router.replace("./student/dashboard");
        return;
      }

      // Check if onboarding has been completed
      const onboardingCompleted = localStorage.getItem("onboardingCompleted.");

      if (onboardingCompleted === "true") {
        router.replace("./student/login");
      } else {
        router.replace("./splashscreen");
      }
    })

    return () => unsubscribe();
  }, [router]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 rounded-full border-4 border-[#16834A] border-t-transparent animate-spin">
          <p className="text-sm font-medium text-grey-500">
            Preparing your learning experience...
          </p>
        </div>
      </div>
    </main>
  )
}

export default HomePage
*/

/*
"use client";

import { useState } from "react";

import {
  registerUser,
  loginUser,
  logoutUser,
  resetPassword,
  getUserProfile,
} from "@/lib/auth";

export default function AuthTestPage() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    matricNumber: "",
    faculty: "",
    department: "",
  });

  const [uid, setUid] = useState("");
  const [message, setMessage] = useState("");
  const [profile, setProfile] = useState<unknown>(null);
  const [loading, setLoading] = useState(false);

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleError = (error: unknown) => {
    const message =
      error instanceof Error ? error.message : "Something went wrong.";

    setMessage(`Error: ${message}`);
  };

  const runAction = async (action: () => Promise<void>) => {
    setLoading(true);
    setMessage("");
    setProfile(null);

    try {
      await action();
    } catch (error) {
      handleError(error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = () =>
    runAction(async () => {
      const user = await registerUser(
        form.fullName,
        form.email,
        form.password,
        form.matricNumber,
        form.faculty,
        form.department
      );

      setUid(user.uid);
      setMessage("Registration successful!");
    });

  const handleLogin = () =>
    runAction(async () => {
      const user = await loginUser(form.email, form.password);

      setUid(user.uid);
      setMessage("Login successful!");
    });

  const handleProfile = () =>
    runAction(async () => {
      if (!uid) {
        throw new Error("Register or log in first.");
      }

      const data = await getUserProfile(uid);

      if (!data) {
        throw new Error("Student profile not found.");
      }

      setProfile(data);
      setMessage("Student profile retrieved successfully!");
    });

  const handleReset = () =>
    runAction(async () => {
      await resetPassword(form.email);
      setMessage("Password reset email sent!");
    });

  const handleLogout = () =>
    runAction(async () => {
      await logoutUser();
      setUid("");
      setProfile(null);
      setMessage("Logout successful!");
    });

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 outline-none focus:border-green-600";

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 text-gray-900">
      <div className="mx-auto max-w-xl space-y-6">

        <header>
          <h1 className="text-3xl font-bold">
            IMSU Exam Prep
          </h1>
          <p className="mt-2 text-gray-500">
            Firebase Authentication Backend Test
          </p>
        </header>

        <section className="space-y-4 rounded-xl border bg-white p-6 shadow-sm">

          <h2 className="text-lg font-semibold">
            Student Information
          </h2>

          <input
            className={inputClass}
            placeholder="Full Name"
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
          />

          <input
            className={inputClass}
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
          />

          <input
            className={inputClass}
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => updateField("password", e.target.value)}
          />

          <input
            className={inputClass}
            placeholder="Matric Number"
            value={form.matricNumber}
            onChange={(e) => updateField("matricNumber", e.target.value)}
          />

          <input
            className={inputClass}
            placeholder="Faculty"
            value={form.faculty}
            onChange={(e) => updateField("faculty", e.target.value)}
          />

          <input
            className={inputClass}
            placeholder="Department"
            value={form.department}
            onChange={(e) => updateField("department", e.target.value)}
          />

        </section>

        <section className="space-y-3 rounded-xl border bg-white p-6 shadow-sm">

          <h2 className="text-lg font-semibold">
            Authentication Tests
          </h2>

          <button
            onClick={handleRegister}
            disabled={loading}
            className="w-full rounded-lg bg-green-700 p-3 font-medium text-white disabled:opacity-50"
          >
            Register Student
          </button>

          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full rounded-lg bg-blue-700 p-3 font-medium text-white disabled:opacity-50"
          >
            Login Student
          </button>

          <button
            onClick={handleProfile}
            disabled={loading}
            className="w-full rounded-lg bg-gray-800 p-3 font-medium text-white disabled:opacity-50"
          >
            Retrieve Student Profile
          </button>

          <button
            onClick={handleReset}
            disabled={loading}
            className="w-full rounded-lg bg-orange-600 p-3 font-medium text-white disabled:opacity-50"
          >
            Reset Password
          </button>

          <button
            onClick={handleLogout}
            disabled={loading}
            className="w-full rounded-lg bg-red-600 p-3 font-medium text-white disabled:opacity-50"
          >
            Logout
          </button>

        </section>

        {loading && (
          <p className="text-center text-sm text-gray-500">
            Processing request...
          </p>
        )}

        {message && (
          <div className="whitespace-pre-wrap break-words rounded-lg border bg-white p-4 text-sm">
            {message}
          </div>
        )}

        {uid && (
          <div className="break-all rounded-lg border bg-white p-4 text-sm">
            <p className="font-semibold">Authenticated User UID</p>
            <p className="mt-1 text-gray-600">{uid}</p>
          </div>
        )}

    
      </div>
    </main>
  );
}
*/