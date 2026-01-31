// Artificial delay to simulate processing
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock Knowledge Base
const CATEGORIES = {
    pothole: { category: "Road Maintenance", severity: "High" },
    garbage: { category: "Sanitation", severity: "Medium" },
    light: { category: "Infrastructure/Electrical", severity: "Medium" },
    water: { category: "Water Supply", severity: "High" },
    noise: { category: "Noise Pollution", severity: "Low" },
    default: { category: "General Inquiry", severity: "Low" }
};

export async function analyzeIssue(description) {
    await delay(2000); // Simulate thinking

    const lowerDesc = description.toLowerCase();

    let result = CATEGORIES.default;

    if (lowerDesc.includes('pothole') || lowerDesc.includes('road')) result = CATEGORIES.pothole;
    else if (lowerDesc.includes('garbage') || lowerDesc.includes('trash') || lowerDesc.includes('waste')) result = CATEGORIES.garbage;
    else if (lowerDesc.includes('light') || lowerDesc.includes('lamp') || lowerDesc.includes('dark')) result = CATEGORIES.light;
    else if (lowerDesc.includes('water') || lowerDesc.includes('leak') || lowerDesc.includes('pipe')) result = CATEGORIES.water;
    else if (lowerDesc.includes('noise') || lowerDesc.includes('loud')) result = CATEGORIES.noise;

    return result;
}

export async function generateComplaint(details) {
    await delay(1500); // Simulate generating text

    const { category, severity, description, location = "Not specified" } = details;

    return `Subject: Formal Complaint - ${category} Issue

To the Municipal Authority,

I am writing to formally report a ${severity.toLowerCase()} severity issue regarding ${category} at the following location: ${location}.

Details of the observation:
"${description}"

This issue poses a potential risk to public safety and proper sanitation standards. I request an immediate inspection and resolution of this matter.

Thank you for your prompt attention.

Sincerely,
[Concerned Citizen]`;
}
