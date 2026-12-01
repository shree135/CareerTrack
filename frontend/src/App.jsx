import { useState , useEffect } from 'react'
import './App.css'

function App() {

  const [companyName,setCompanyName] = useState("")
  const [jobName,setJobName] = useState("")
  const [locationName,setLocationName] = useState("")
  const [date,setDate] = useState("")
  const [status,setStatus] = useState("Applied")
  const [notes,setNotes] = useState("")
  const [Applications,setApplication] = useState([])
  const [editingId,setEditingId] = useState(null)
  const [search,setSearch] = useState("")
  const [filterStatus,setFilterStatus] = useState("All")

  const statusColors={
    Applied: "bg-[#f2e0f0]",
    Interview: "bg-[#feb8b8]",
    Selected: "bg-[#20fd39]",
    Rejected: "bg-[#fc6262]"
  }

  useEffect(()=>{
    fetchApplications()
  },[])

  async function fetchApplications(){
    try{
      const data= await fetch("http://localhost:5001/api/applications")
      if(!data.ok){
        throw new Error("Failed to fetch applications")
      }
      const response= await data.json()
      setApplication(response)
    }
    catch(error){
      console.log(error)
    }
  }

  const filterApplications = Applications.filter(
    (application)=>( application.jobName.toLowerCase().includes(search.toLowerCase()) ||
  application.companyName.toLowerCase().includes(search.toLowerCase())) &&
  (filterStatus==="All"|| application.status===filterStatus))
 
  async function handleApplication(e){
    e.preventDefault() // to stop refreshing the page when submitted
    const newApplication={
      companyName:companyName.toUpperCase(),
      jobName:jobName,
      locationName:locationName,
      date:date,
      status:status,
      notes:notes
    }
    if(editingId===null){
      try{
        const response=await fetch("http://localhost:5001/api/applications",{
          method: "POST",
          headers:{
            "Content-Type":"application/json"
          },
          body:JSON.stringify(newApplication)
        })
        if(!response.ok){
              throw new Error("Failed to add application")
          }

          await fetchApplications()
      }
      catch(error){
        console.log(error)
        return
      }
      
    }
    else{
      try{
        const response=await fetch(`http://localhost:5001/api/applications/${editingId}`,{
          method: "PUT",
          headers:{
            "Content-Type":"application/json"
          },
          body: JSON.stringify(newApplication)
        })
        if(!response.ok){
          throw new Error("Failed to update application")
        }
        await fetchApplications()
    }
    catch(error){
      console.log(error)
      return
    }
    }
    setCompanyName("")
    setJobName("")
    setLocationName("")
    setDate("")
    setStatus("Applied")
    setNotes("")
    setEditingId(null)
  }

  async function handleDelete(id){
      try{
        const response=await fetch(`http://localhost:5001/api/applications/${id}`,{
          method: "DELETE"
        })
        if(!response.ok){
          throw new Error("Failed to delete")
        }
        await fetchApplications()
      }
      catch(error){
        console.log(error)
        return
      }
  }

  function handleEdit(application){
      setEditingId(application._id)
      setCompanyName(application.companyName)
      setJobName(application.jobName)
      setLocationName(application.locationName)
      setDate(application.date)
      setNotes(application.notes)
      setStatus(application.status)
  }

  return (
    <div className='m-2'>
      <header>
        <div className='bg-blue-700 text-white p-3 pb-6 rounded-md shadow-xl'>
          <h1 className='font-bold text-3xl'>CareerTrack</h1>
          <p>Your career journey, organised</p>
        </div>
      </header>

      <section className='mt-3 pl-2 border rounded-md bg-[#f8fafc]'>
        <form 
          onSubmit={handleApplication}
          className='p-2 pb-4 shadow-sm'>
          <h1 className='font-semibold text-lg'>Add Job Application</h1>
            <p className='pt-2 pb-1'>Company name</p>
            <input
            required
            className='w-full p-1 rounded-sm border'
            value={companyName}
            placeholder='Enter company name'
            onChange={(e)=>setCompanyName(e.target.value)}
            />
            <p className='pt-2 pb-1'>Job role</p>
            <input
            required
            className='w-full p-1 rounded-sm border'
            value={jobName}
            placeholder='Enter job role'
            onChange={(e)=>setJobName(e.target.value)}
            />
            <p className='pt-2 pb-1'>Location</p>
            <input
            required
            className='w-full p-1 rounded-sm border'
            value={locationName}
            placeholder='Enter location name'
            onChange={(e)=>setLocationName(e.target.value)}
            />
            <p className='pt-2 pb-1'>Applied Date</p>
            <input
            required
            className='w-full p-1 rounded-sm border' 
            value={date}
            type='date'
            onChange={(e)=>setDate(e.target.value)}
            />
            <p className='pt-1 pb-1'>Status</p>
            <select 
              className='w-full p-2 rounded-sm border'
              value={status}
              onChange={(e)=>setStatus(e.target.value)}>
              <option>Applied</option>
              <option>Interview</option>
              <option>Selected</option>
              <option>Rejected</option>
            </select>
            <p className='pt-2 pb-1'>Notes</p>
            <textarea
            className='w-full p-2 border rounded-sm'
            rows={4} 
            value={notes}
            placeholder='Enter additional notes'
            onChange={(e)=>setNotes(e.target.value)}
            />
            <button 
              type='submit'
              className='bg-blue-700 text-white w-full mt-4 p-2 rounded-xl hover:bg-blue-500'>
                { editingId===null ? "+Add Application" : "Update application"}
            </button>
          </form>
      </section>

      <input
            className='mt-3 w-full border p-2 rounded-sm'
            value={search}
            placeholder='🔍Search the job by company name or job role'
            onChange={(e)=>setSearch(e.target.value)}
            />
      <select
        className='w-full border mt-2 rounded-md p-1'
        value={filterStatus}
        onChange={(e)=>setFilterStatus(e.target.value)}>
        <option>All</option>
        <option>Applied</option>
        <option>Interview</option>
        <option>Selected</option>
        <option>Rejected</option>
      </select>

      <section className='mt-3'>
        <h2 className='font-bold text-center text-2xl'>Your Applications</h2>
        {filterApplications.length===0 ? (<p className='text-center text-gray-500 mt-3'>❌No applications found</p>) :
        (filterApplications.map((application)=>(
          <div 
            key={application._id}
            className='bg-[#faeaea] p-3 rounded-md hover:-translate-y-2 mt-3 transition-transform'>
            <div className='flex justify-between'>
              <h2 className='font-bold'>{application.companyName}</h2>
              <p className={`pt-1 pb-1 pl-3 pr-3 rounded-2xl ${statusColors[application.status]}`}>
                {application.status}</p>
            </div>
            <h3>{application.jobName}</h3>
            <p>📍{application.locationName}</p>
            <p>🕛{application.date}</p>
            <hr/>
            <div className='flex justify-between'>
              <p>{application.notes}</p>
              <div className='flex justify-end'>
                <button
                  onClick={()=>handleEdit(application)}
                  className='bg-[#fba6a6] mt-3 mr-3 pt-1 pb-1 pl-2 pr-2 rounded-md'>
                  ✏️Edit
                </button>
                <button 
                  onClick={()=>handleDelete(application._id)}
                  className='bg-[#ff6c6c] mt-3 pt-1 pb-1 pl-2 pr-2 rounded-md'>
                  🗑Delete
                </button>
              </div>
            </div>
          </div>
        )))}
      </section>
    </div>
  )
}


export default App
