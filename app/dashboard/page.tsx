"use client"

import { useEffect, useState } from "react"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"

export default function Dashboard() {

  const [cases, setCases] = useState([])
  const [search, setSearch] = useState("")

  useEffect(() => {
    fetch("https://neoconnect-backend-xf0o.onrender.com/cases/all")
      .then(res => res.json())
      .then(data => setCases(data))
  }, [])

  // Department analytics data
  const departmentData = Object.values(
    cases.reduce((acc: any, c: any) => {
      if (!acc[c.department]) {
        acc[c.department] = { department: c.department, count: 0 }
      }
      acc[c.department].count += 1
      return acc
    }, {})
  )

  // Hotspot detection
  const hotspots = departmentData.filter((d: any) => d.count >= 2)

  // Dashboard statistics
  const totalCases = cases.length
  const resolvedCases = cases.filter((c:any)=>c.status === "Resolved").length
  const openCases = cases.filter((c:any)=>c.status !== "Resolved").length
  const highSeverity = cases.filter((c:any)=>c.severity === "High").length

  // Status chart data
  const statusData = [
    { status: "New", count: cases.filter((c:any)=>c.status === "New").length },
    { status: "In Progress", count: cases.filter((c:any)=>c.status === "In Progress").length },
    { status: "Pending", count: cases.filter((c:any)=>c.status === "Pending").length },
    { status: "Resolved", count: cases.filter((c:any)=>c.status === "Resolved").length },
    { status: "Escalated", count: cases.filter((c:any)=>c.status === "Escalated").length },
  ]

  // Search filtering
  const filteredCases = cases.filter((c:any)=>
    c.trackingId.toLowerCase().includes(search.toLowerCase()) ||
    c.department.toLowerCase().includes(search.toLowerCase()) ||
    c.category.toLowerCase().includes(search.toLowerCase())
  )

  // Update status
  const updateStatus = async (id:string,status:string)=>{

    await fetch(`https://neoconnect-backend-xf0o.onrender.com/cases/update-status/${id}`,{
      method:"PUT",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({status})
    })

    window.location.reload()
  }

  // Assign manager
  const assignManager = async(id:string,manager:string)=>{

    await fetch(`https://neoconnect-backend-xf0o.onrender.com/cases/assign-manager/${id}`,{
      method:"PUT",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({manager})
    })

    window.location.reload()
  }

  // Update notes
  const updateNote = async(id:string,notes:string)=>{

    await fetch(`https://neoconnect-backend-xf0o.onrender.com/cases/add-note/${id}`,{
      method:"PUT",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({notes})
    })
  }

  return (

    <div className="p-10 bg-gray-100 min-h-screen">

      {/* Statistics Cards */}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

        <div className="bg-white shadow rounded p-4 text-center">
          <h2 className="text-sm text-gray-500">Total Complaints</h2>
          <p className="text-2xl font-bold">{totalCases}</p>
        </div>

        <div className="bg-white shadow rounded p-4 text-center">
          <h2 className="text-sm text-gray-500">Open Cases</h2>
          <p className="text-2xl font-bold text-yellow-600">{openCases}</p>
        </div>

        <div className="bg-white shadow rounded p-4 text-center">
          <h2 className="text-sm text-gray-500">Resolved Cases</h2>
          <p className="text-2xl font-bold text-green-600">{resolvedCases}</p>
        </div>

        <div className="bg-white shadow rounded p-4 text-center">
          <h2 className="text-sm text-gray-500">High Severity</h2>
          <p className="text-2xl font-bold text-red-600">{highSeverity}</p>
        </div>

      </div>

      {/* Hotspot Alert */}

      {hotspots.length > 0 && (
        <div className="mb-6 p-4 bg-red-100 border border-red-400 rounded">

          <h2 className="text-red-700 font-bold mb-2">
            ⚠ Department Hotspots
          </h2>

          {hotspots.map((h: any) => (
            <p key={h.department} className="text-red-600">
              {h.department} department has {h.count} complaints
            </p>
          ))}

        </div>
      )}

      {/* Search */}

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by Tracking ID, Department, or Category..."
          className="border p-2 rounded w-full"
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />
      </div>

      {/* Cases Table */}

      <div className="bg-white shadow rounded p-4">

        <table className="w-full border">

          <thead className="bg-gray-200">
            <tr>
              <th className="p-2">Tracking ID</th>
              <th className="p-2">Category</th>
              <th className="p-2">Department</th>
              <th className="p-2">Severity</th>
              <th className="p-2">Manager</th>
              <th className="p-2">Notes</th>
              <th className="p-2">Status</th>
            </tr>
          </thead>

          <tbody>

            {filteredCases.map((c:any)=>(

              <tr key={c._id} className="border-t">

                <td className="p-2">{c.trackingId}</td>
                <td className="p-2">{c.category}</td>
                <td className="p-2">{c.department}</td>

                {/* Severity */}

                <td className="p-2">
                  <span
                    className={
                      c.severity === "High"
                        ? "text-red-600 font-semibold"
                        : c.severity === "Medium"
                        ? "text-yellow-600 font-semibold"
                        : "text-green-600 font-semibold"
                    }
                  >
                    {c.severity}
                  </span>
                </td>

                {/* Manager */}

                <td className="p-2">

                  <select
                    value={c.manager || "Unassigned"}
                    onChange={(e)=>assignManager(c._id,e.target.value)}
                    className="border p-1 rounded"
                  >
                    <option>Unassigned</option>
                    <option>Manager A</option>
                    <option>Manager B</option>
                    <option>Manager C</option>
                  </select>

                </td>

                {/* Notes */}

                <td className="p-2">

                  <textarea
                    defaultValue={c.notes || ""}
                    onBlur={(e)=>updateNote(c._id,e.target.value)}
                    className="border p-1 rounded w-full"
                  />

                </td>

                {/* Status */}

                <td className="p-2">

                  <select
                    value={c.status}
                    onChange={(e)=>updateStatus(c._id,e.target.value)}
                    className={
                      c.status === "Escalated"
                        ? "bg-red-300 border p-1 rounded"
                        : c.status === "Resolved"
                        ? "bg-green-200 border p-1 rounded"
                        : c.status === "In Progress"
                        ? "bg-yellow-200 border p-1 rounded"
                        : c.status === "Pending"
                        ? "bg-orange-200 border p-1 rounded"
                        : "bg-gray-200 border p-1 rounded"
                    }
                  >

                    <option>New</option>
                    <option>In Progress</option>
                    <option>Pending</option>
                    <option>Resolved</option>
                    <option>Escalated</option>

                  </select>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* Department Chart */}

      <div className="mt-10 bg-white shadow rounded p-6">

        <h2 className="text-2xl font-bold mb-4">
          Cases by Department
        </h2>

        <div style={{ width: "100%", height: 300 }}>

          <ResponsiveContainer>

            <BarChart data={departmentData}>
              <XAxis dataKey="department" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#4f46e5" />
            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* Status Chart */}

      <div className="mt-10 bg-white shadow rounded p-6">

        <h2 className="text-2xl font-bold mb-4">
          Cases by Status
        </h2>

        <div style={{ width: "100%", height: 300 }}>

          <ResponsiveContainer>

            <BarChart data={statusData}>
              <XAxis dataKey="status" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#ef4444" />
            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>
  )
}