export default function SearchFilter({
    search,
    setSearch,
    filterStatus,
    setFilterStatus
}) {
    return (
        <>
            <input
                className='mt-3 w-full border p-2 rounded-sm'
                value={search}
                placeholder='🔍Search the job by company name or job role'
                onChange={(e) => setSearch(e.target.value)}
            />

            <select
                className='w-full border mt-2 rounded-md p-1'
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
            >
                <option>All</option>
                <option>Applied</option>
                <option>Interview</option>
                <option>Selected</option>
                <option>Rejected</option>
            </select>
        </>
    )
}