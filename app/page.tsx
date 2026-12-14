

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





/*"use client";
/*
import { useState} from 'react'
import { 
  registerUser,
  loginUser, 
  logoutUser,
  resetPassword,
  getUserProfile
} from '@/lib/auth';
import { register } from 'module';

const Page = () => {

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
  const [profile, setProfile] = useState("");

  useState<unknown> (null);
  const [loading, setLoading] = useState(false);

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value}))
  };

  const handleError = (error: unknown) => {
    const message = error instanceof Error ? error.message : "Something went wrong.";
    setMessage(`Error: ${message}`);
  };

  const runAction = async (action: () => Promise <void>) => {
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

  const handleRegister = () => {
   runAction(async () => {
    const user = await registerUser(
      form.fullName,
      form.email,
      form.password,
      form.matricNumber,
      form.faculty,
      form.department
    );

    setUid(user .uid);
    setMessage("Registration Successful!");
   });

      const handleLogin = () =>
        runAction(async () => {
          const user = await loginUser(form.email, form.password);
            setUid(user .uid);
    setMessage("Login Successful!");
        }) 

     const handleProfile = () => 
      runAction(async () => {
        if (!uid) {
          throw new Error ("Register or log in first.");
        }

        const data = await getUserProfile(uid);

        if(!data) {
          throw new Error("Student profile not found.");
        }

        setProfile(data);
        setMessage("Student profile retrieved successfully!");
      });

      const handleLogout =  () => 
       runAction(async () => {
        await logoutUser();
        setUid("");
        setProfile(null);
        setMessage("Logout successful!");
       });

       const inputClass = "w-full rounded-lg border border-grey-300 bg-white p-3 text-grey-900 outline-none focus:border-green-600"
      
     const handleReset = () => 
      runAction(async () => {
        await resetPassword(form.email);
        setMessage("Password reset email sent!");
      });


  return (
    <main className='min-h-screen bg-grey-50 px-4 py-10 text-grey-900'>
      <h1 className='text-2xl font-bold'>
        IMSU Exam Prep - Auth Test
      </h1>

      <input 
       className={inputClass}
       placeholder='Full Name'
       value={form.fullName}
       onChange={(e) => updateField("fullName", e.target.value)}
      />

        <input 
       className={inputClass}
       placeholder='Email'
       value={form.email}
       onChange={(e) => updateField("email", e.target.value)}
      />

        <input 
       className={inputClass}
       placeholder='Password'
       value={form.password}
       onChange={(e) => updateField("password", e.target.value)}
      />

        <input 
       className={inputClass}
       placeholder='Matric Number'
       value={form.matricNumber}
       onChange={(e) => updateField("matricNumber", e.target.value)}
      />

        <input 
       className={inputClass}
       placeholder='Faculty'
       value={form.faculty}
       onChange={(e) => updateField("form", e.target.value)}
      />

        <input 
       className={inputClass}
       placeholder='Department'
       value={form.department}
       onChange={(e) => updateField("department", e.target.value)}
      />

      <div className='grid grid-cols-2 gap-3'>
        <button className='rounded bg-green-700 p-3 text-white' onClick={handleRegister} disabled={loading}>Register</button>
           <button className='rounded bg-green-700 p-3 text-white' onClick={handleLogin} disabled={loading}>Login</button>
        <button className='rounded bg-grey-800 p-3 text-white' onClick={handleProfile} disabled={loading}>Get Profile</button>
        <button className='rounded bg-orange-600 p-3 text-white' onClick={handleReset} disabled={loading}>Reset Password</button>
        <button className='col-span-2 rounded bg-red-600 p-3 text-white' onClick={handleLogout} disabled={loading}>Logout</button>
      </div>

      <pre className='overflow-auto whitespace-pre-wrap rounded bg-grey-100 p-4 text-sm text-black'>{message}</pre>
    </main>
  )
}

export default Page;

*/