const API_URL = import.meta.env.VITE_API_URL

export async function getApplications() {
    const response = await fetch(API_URL)

    if (!response.ok) {
        throw new Error("Failed to fetch applications")
    }

    return await response.json()
}

export async function addApplication(application) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(application)
    })

    if (!response.ok) {
        throw new Error("Failed to add application")
    }

    return await response.json()
}

export async function updateApplication(id, application) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(application)
    })

    if (!response.ok) {
        throw new Error("Failed to update application")
    }

    return await response.json()
}

export async function deleteApplication(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    })

    if (!response.ok) {
        throw new Error("Failed to delete application")
    }
}