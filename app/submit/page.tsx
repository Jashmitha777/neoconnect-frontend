"use client"

import { useState } from "react"

export default function SubmitPage() {

  const [form, setForm] = useState({
    category: "",
    department: "",
    location: "",
    severity: "",
    description: "",
    anonymous: false
  })

  const [fileName, setFileName] = useState("")

  const handleSubmit = async (e:any) => {

    e.preventDefault()

    try {

      const res = await fetch("https://neoconnect-backend-xf0o.onrender.com/cases/submit",{
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify(form)
      })

      const data = await res.json()

      alert("Complaint submitted! Tracking ID: " + data.trackingId)

      setForm({
        category:"",
        department:"",
        location:"",
        severity:"",
        description:"",
        anonymous:false
      })

      setFileName("")

    }catch(error){
      alert("Error submitting complaint")
    }

  }

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-xl">

        <h1 className="text-3xl font-bold mb-6 text-center">
          Submit Complaint
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          {/* Category */}

          <div>
            <label className="text-sm font-medium">Category</label>
            <input
              placeholder="Safety, Policy, HR..."
              className="border p-2 rounded w-full"
              value={form.category}
              onChange={(e)=>setForm({...form,category:e.target.value})}
            />
          </div>

          {/* Department */}

          <div>
            <label className="text-sm font-medium">Department</label>
            <input
              placeholder="Enter department"
              className="border p-2 rounded w-full"
              value={form.department}
              onChange={(e)=>setForm({...form,department:e.target.value})}
            />
          </div>

          {/* Location */}

          <div>
            <label className="text-sm font-medium">Location</label>
            <input
              placeholder="Office location"
              className="border p-2 rounded w-full"
              value={form.location}
              onChange={(e)=>setForm({...form,location:e.target.value})}
            />
          </div>

          {/* Severity */}

          <div>
            <label className="text-sm font-medium">Severity</label>
            <select
              className="border p-2 rounded w-full"
              value={form.severity}
              onChange={(e)=>setForm({...form,severity:e.target.value})}
            >
              <option>Select Severity</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>

          {/* Description */}

          <div>
            <label className="text-sm font-medium">Description</label>
            <textarea
              placeholder="Describe the issue"
              className="border p-2 rounded w-full"
              value={form.description}
              onChange={(e)=>setForm({...form,description:e.target.value})}
            />
          </div>

          {/* File Upload */}

          <div>
            <label className="text-sm font-medium">Attach File</label>

            <div className="flex items-center gap-3 mt-2">

              <label
                htmlFor="fileUpload"
                className="bg-gray-200 px-4 py-2 rounded cursor-pointer hover:bg-gray-300"
              >
                Upload File
              </label>

              <span className="text-sm text-gray-500">
                {fileName || "No file chosen"}
              </span>

              <input
                id="fileUpload"
                type="file"
                className="hidden"
                onChange={(e)=>setFileName(e.target.files?.[0]?.name || "")}
              />

            </div>

          </div>

          {/* Anonymous Toggle */}

          <div className="flex items-center gap-2 mt-2">

            <input
              type="checkbox"
              checked={form.anonymous}
              onChange={(e)=>setForm({...form,anonymous:e.target.checked})}
            />

            <label className="text-sm">
              Submit Anonymously
            </label>

          </div>

          {/* Submit Button */}

          <button
            type="submit"
            className="bg-black text-white p-3 rounded mt-4 hover:bg-gray-800 transition"
          >
            Submit Complaint
          </button>

        </form>

      </div>

    </div>

  )

}