export default function ApplicationForm({
    companyName, setCompanyName,
    jobName, setJobName,
    locationName, setLocationName,
    date, setDate,
    status, setStatus,
    notes, setNotes,
    editingId,
    handleApplication
}) {
    return (
        <section className='mt-3 pl-2 border rounded-md bg-[#f8fafc]'>
            <form
                onSubmit={handleApplication}
                className='p-2 pb-4 shadow-sm'
            >
                <h1 className='font-semibold text-lg'>
                    {editingId === null
                        ? "Add Job Application"
                        : "Edit Job Application"}
                </h1>

                <p className='pt-2 pb-1'>Company name</p>
                <input
                    required
                    className='w-full p-1 rounded-sm border'
                    value={companyName}
                    placeholder='Enter company name'
                    onChange={(e) => setCompanyName(e.target.value)}
                />

                <p className='pt-2 pb-1'>Job role</p>
                <input
                    required
                    className='w-full p-1 rounded-sm border'
                    value={jobName}
                    placeholder='Enter job role'
                    onChange={(e) => setJobName(e.target.value)}
                />

                <p className='pt-2 pb-1'>Location</p>
                <input
                    required
                    className='w-full p-1 rounded-sm border'
                    value={locationName}
                    placeholder='Enter location name'
                    onChange={(e) => setLocationName(e.target.value)}
                />

                <p className='pt-2 pb-1'>Applied Date</p>
                <input
                    required
                    className='w-full p-1 rounded-sm border'
                    value={date}
                    type='date'
                    onChange={(e) => setDate(e.target.value)}
                />

                <p className='pt-1 pb-1'>Status</p>
                <select
                    className='w-full p-2 rounded-sm border'
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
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
                    onChange={(e) => setNotes(e.target.value)}
                />

                <button
                    type='submit'
                    className='bg-blue-700 text-white w-full mt-4 p-2 rounded-xl hover:bg-blue-500'
                >
                    {editingId === null
                        ? "+Add Application"
                        : "Update application"}
                </button>
            </form>
        </section>
    )
}