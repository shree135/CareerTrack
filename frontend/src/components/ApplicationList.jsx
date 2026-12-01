import ApplicationCard from './ApplicationCard'

export default function ApplicationList({
    filterApplications,
    handleEdit,
    handleDelete
}) {
    return (
        <section className='mt-3'>
            <h2 className='font-bold text-center text-2xl'>
                Your Applications
            </h2>

            {filterApplications.length === 0 ? (
                <p className='text-center text-gray-500 mt-3'>
                    ❌No applications found
                </p>
            ) : (
                filterApplications.map((application) => (
                    <ApplicationCard
                        key={application._id}
                        application={application}
                        handleEdit={handleEdit}
                        handleDelete={handleDelete}
                    />
                ))
            )}
        </section>
    )
}