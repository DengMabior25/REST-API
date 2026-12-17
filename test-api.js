
const BASE_URL = "http://localhost:3000";

// POST: Create enrollment
async function createEnrollment() {
    const response = await fetch(`${BASE_URL}/api/enrollments`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            studentId: 1,
            courseId: 1,
            semester: "Semester 1"
        })
    });

    const data = await response.json();

    console.log("\nPOST CREATE ENROLLMENT");
    console.log("Status:", response.status);
    console.log("Response:", data);

    return data.data?.id;
}

// GET: All enrollments
async function getAllEnrollments() {
    const response = await fetch(`${BASE_URL}/api/enrollments`);
    const data = await response.json();

    console.log("\nGET ALL ENROLLMENTS");
    console.log("Status:", response.status);
    console.log("Response:", data);
}

// GET: Enrollment by ID
async function getEnrollmentById(id) {
    const response = await fetch(
        `${BASE_URL}/api/enrollments/${id}`
    );

    const data = await response.json();

    console.log("\nGET ENROLLMENT BY ID");
    console.log("Status:", response.status);
    console.log("Response:", data);
}

// PUT: Update enrollment
async function updateEnrollment(id) {
    const response = await fetch(
        `${BASE_URL}/api/enrollments/${id}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                studentId: 1,
                courseId: 1,
                semester: "Semester 2"
            })
        }
    );

    const data = await response.json();

    console.log("\nPUT UPDATE ENROLLMENT");
    console.log("Status:", response.status);
    console.log("Response:", data);
}

// Run all tests
async function runTests() {
    try {
        const id = await createEnrollment();

        if (!id) {
            console.log("Enrollment creation failed. Stopping tests.");
            return;
        }

        await getAllEnrollments();
        await getEnrollmentById(id);
        await updateEnrollment(id);
        await getEnrollmentById(id);

    } catch (error) {
        console.error("Error:", error.message);
    }
}

runTests();
