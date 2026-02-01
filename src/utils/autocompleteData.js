// Mock database of users (in real app, this would come from backend API)
export const userDatabase = [
  { id: 1, name: "John Doe", role: "Senior Engineer", email: "john.doe@company.com", department: "Engineering" },
  { id: 2, name: "Jane Smith", role: "Team Lead", email: "jane.smith@company.com", department: "Engineering" },
  { id: 3, name: "Mike Wilson", role: "Manager", email: "mike.wilson@company.com", department: "Management" },
  { id: 4, name: "Alice Johnson", role: "Engineer", email: "alice.johnson@company.com", department: "Engineering" },
  { id: 5, name: "Bob Brown", role: "Architect", email: "bob.brown@company.com", department: "Architecture" },
  { id: 6, name: "Charlie Davis", role: "Engineer", email: "charlie.davis@company.com", department: "Engineering" },
  { id: 7, name: "David Miller", role: "QA Engineer", email: "david.miller@company.com", department: "QA" },
  { id: 8, name: "Eva Garcia", role: "Senior Engineer", email: "eva.garcia@company.com", department: "Engineering" },
  { id: 9, name: "Frank Lee", role: "Technical Lead", email: "frank.lee@company.com", department: "Engineering" },
  { id: 10, name: "Grace Taylor", role: "Manager", email: "grace.taylor@company.com", department: "Management" },
  { id: 11, name: "Henry Clark", role: "Engineer", email: "henry.clark@company.com", department: "Engineering" },
  { id: 12, name: "Ivy Martinez", role: "Senior QA", email: "ivy.martinez@company.com", department: "QA" },
  { id: 13, name: "Jack Wilson", role: "DevOps Engineer", email: "jack.wilson@company.com", department: "DevOps" },
  { id: 14, name: "Karen White", role: "Product Manager", email: "karen.white@company.com", department: "Product" },
  { id: 15, name: "Leo Thompson", role: "Engineering Manager", email: "leo.thompson@company.com", department: "Management" },
  { id: 16, name: "Mona Gupta", role: "Senior Architect", email: "mona.gupta@company.com", department: "Architecture" },
  { id: 17, name: "Nathan Yang", role: "Software Engineer", email: "nathan.yang@company.com", department: "Engineering" },
  { id: 18, name: "Olivia Park", role: "QA Lead", email: "olivia.park@company.com", department: "QA" },
  { id: 19, name: "Peter Kim", role: "Technical Director", email: "peter.kim@company.com", department: "Management" },
  { id: 20, name: "Quinn Zhang", role: "Principal Engineer", email: "quinn.zhang@company.com", department: "Engineering" },
];

// Mock backend search function (simulates API call)
export const searchUsers = async (query, limit = 10) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  if (!query || query.length < 3) {
    // Return empty or recent/searched users when query is too short
    return [];
  }
  
  const lowerQuery = query.toLowerCase();
  
  // Simulate database search across multiple fields
  const results = userDatabase.filter(user => {
    const searchFields = [
      user.name.toLowerCase(),
      user.email.toLowerCase(),
      user.role.toLowerCase(),
      user.department.toLowerCase()
    ];
    
    return searchFields.some(field => field.includes(lowerQuery));
  });
  
  // Sort by relevance (name matches first, then email, then role, then department)
  const sortedResults = results.sort((a, b) => {
    const aNameMatch = a.name.toLowerCase().includes(lowerQuery);
    const bNameMatch = b.name.toLowerCase().includes(lowerQuery);
    const aEmailMatch = a.email.toLowerCase().includes(lowerQuery);
    const bEmailMatch = b.email.toLowerCase().includes(lowerQuery);
    
    if (aNameMatch && !bNameMatch) return -1;
    if (!aNameMatch && bNameMatch) return 1;
    if (aEmailMatch && !bEmailMatch) return -1;
    if (!aEmailMatch && bEmailMatch) return 1;
    
    return a.name.localeCompare(b.name);
  });
  
  return sortedResults.slice(0, limit);
};

// Get recently assigned users (for initial dropdown)
export const getRecentUsers = async (limit = 5) => {
  await new Promise(resolve => setTimeout(resolve, 100));
  // In real app, this would come from backend based on user's recent activity
  return userDatabase.slice(0, limit);
};

// Get popular/commonly assigned users
export const getCommonUsers = async (limit = 5) => {
  await new Promise(resolve => setTimeout(resolve, 100));
  // In real app, this would be based on assignment frequency
  return userDatabase.slice(5, 10);
};