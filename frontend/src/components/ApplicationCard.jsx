export default function ApplicationCard({
    application,
    handleEdit,
    handleDelete
}) {
    const statusColors = {
        Applied: "bg-[#f2e0f0]",
        Interview: "bg-[#feb8b8]",
        Selected: "bg-[#20fd39]",
        Rejected: "bg-[#fc6262]"
    }

    return (
        <div className='bg-[#faeaea] p-3 rounded-md hover:-translate-y-2 mt-3 transition-transform'>
            <div className='flex justify-between'>
                <h2 className='font-bold'>
                    {application.companyName}
                </h2>

                <p className={`pt-1 pb-1 pl-3 pr-3 rounded-2xl ${statusColors[application.status]}`}>
                    {application.status}
                </p>
            </div>

            <h3>{application.jobName}</h3>
            <p>📍{application.locationName}</p>
            <p>🕛{application.date}</p>

            <hr />

            <div className='flex justify-between'>
                <p>{application.notes}</p>

                <div className='flex justify-end'>
                    <button
                        onClick={() => handleEdit(application)}
                        className='bg-[#fba6a6] mt-3 mr-3 pt-1 pb-1 pl-2 pr-2 rounded-md'
                    >
                        ✏️Edit
                    </button>

                    <button
                        onClick={() => handleDelete(application._id)}
                        className='bg-[#ff6c6c] mt-3 pt-1 pb-1 pl-2 pr-2 rounded-md'
                    >
                        🗑Delete
                    </button>
                </div>
            </div>
        </div>
    )
}