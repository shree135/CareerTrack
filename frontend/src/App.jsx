import { useState , useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import SearchFilter from './components/SearchFilter'
import ApplicationForm from './components/ApplicationForm'
import ApplicationList from './components/ApplicationList'
import {
    getApplications,
    addApplication,
    updateApplication,
    deleteApplication
} from './services/applicationApi'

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

  async function fetchApplications() {
        try {
            const response = await getApplications()
            setApplication(response)
        }
        catch (error) {
            console.log(error)
        }
    }

  const filterApplications = Applications.filter(
    (application)=>( application.jobName.toLowerCase().includes(search.toLowerCase()) ||
  application.companyName.toLowerCase().includes(search.toLowerCase())) &&
  (filterStatus==="All"|| application.status===filterStatus))
 
  async function handleApplication(e) {
    e.preventDefault()

    const newApplication = {
        companyName: companyName.toUpperCase(),
        jobName: jobName,
        locationName: locationName,
        date: date,
        status: status,
        notes: notes
    }

    try {
        if (editingId === null) {
            await addApplication(newApplication)
        }
        else {
            await updateApplication(editingId, newApplication)
        }

        await fetchApplications()
    }
    catch (error) {
        console.log(error)
        return
    }

    setCompanyName("")
    setJobName("")
    setLocationName("")
    setDate("")
    setStatus("Applied")
    setNotes("")
    setEditingId(null)
}

  async function handleDelete(id) {
    try {
        await deleteApplication(id)
        await fetchApplications()
    }
    catch (error) {
        console.log(error)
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
        <Header />

        <ApplicationForm
            companyName={companyName}
            setCompanyName={setCompanyName}
            jobName={jobName}
            setJobName={setJobName}
            locationName={locationName}
            setLocationName={setLocationName}
            date={date}
            setDate={setDate}
            status={status}
            setStatus={setStatus}
            notes={notes}
            setNotes={setNotes}
            editingId={editingId}
            handleApplication={handleApplication}
        />

        <SearchFilter
            search={search}
            setSearch={setSearch}
            filterStatus={filterStatus}
            setFilterStatus={setFilterStatus}
        />

        <ApplicationList
            filterApplications={filterApplications}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
        />
    </div>
)
}


export default App
