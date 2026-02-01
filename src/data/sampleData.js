export const sampleData = [
  {
    id: 1,
    ruleName: "Minimum Width Rule",
    pvType: "DRC",
    violationsCount: 12,
    wavedCount: 2,
    fixedCount: 3,
    reviewer: "John Doe",
    status: "In Progress",
    createdBy: "System",
    dateCreated: "2024-01-15",
    violations: [
      { id: "v1", coordinates: { x: 100, y: 200 }, group: "groupA", status: "Open" },
      { id: "v2", coordinates: { x: 150, y: 250 }, group: "groupA", status: "Open" },
      { id: "v3", coordinates: { x: 120, y: 180 }, group: null, status: "Open" },
      { id: "v4", coordinates: { x: 300, y: 400 }, group: null, status: "Waved" },
      { id: "v5", coordinates: { x: 350, y: 450 }, group: "groupB", status: "Fixed" },
      { id: "v6", coordinates: { x: 400, y: 500 }, group: "groupB", status: "Open" },
      { id: "v7", coordinates: { x: 450, y: 550 }, group: null, status: "Open" },
      { id: "v8", coordinates: { x: 500, y: 600 }, group: "groupC", status: "Open" },
      { id: "v9", coordinates: { x: 550, y: 650 }, group: null, status: "Open" },
      { id: "v10", coordinates: { x: 600, y: 700 }, group: null, status: "Open" },
      { id: "v11", coordinates: { x: 650, y: 750 }, group: null, status: "Open" },
      { id: "v12", coordinates: { x: 700, y: 800 }, group: null, status: "Open" }
    ],
    ticketGroups: [
      {
        id: "groupA",
        name: "Group A",
        personInCharge: "Alice Smith",
        violationsCount: 2,
        progress: 50,
        violations: ["v1", "v2"]
      },
      {
        id: "groupB",
        name: "Group B",
        personInCharge: "Bob Johnson",
        violationsCount: 2,
        progress: 75,
        violations: ["v5", "v6"]
      },
      {
        id: "groupC",
        name: "Group C",
        personInCharge: "Charlie Brown",
        violationsCount: 1,
        progress: 0,
        violations: ["v8"]
      }
    ],
    history: [
      { date: "2024-01-15", action: "Ticket Created", user: "System" },
      { date: "2024-01-16", action: "Assigned to John Doe", user: "Admin" },
      { date: "2024-01-17", action: "Status changed to In Progress", user: "John Doe" }
    ]
  },
  {
    id: 2,
    ruleName: "Spacing Rule",
    pvType: "LVS",
    violationsCount: 8,
    wavedCount: 1,
    fixedCount: 2,
    reviewer: "Jane Smith",
    status: "Open",
    createdBy: "System",
    dateCreated: "2024-01-16",
    violations: [
      { id: "v13", coordinates: { x: 200, y: 300 }, group: null, status: "Open" },
      { id: "v14", coordinates: { x: 250, y: 350 }, group: null, status: "Open" },
      { id: "v15", coordinates: { x: 300, y: 400 }, group: null, status: "Fixed" },
      { id: "v16", coordinates: { x: 350, y: 450 }, group: null, status: "Fixed" },
      { id: "v17", coordinates: { x: 400, y: 500 }, group: null, status: "Waved" },
      { id: "v18", coordinates: { x: 450, y: 550 }, group: null, status: "Open" },
      { id: "v19", coordinates: { x: 500, y: 600 }, group: null, status: "Open" },
      { id: "v20", coordinates: { x: 550, y: 650 }, group: null, status: "Open" }
    ],
    ticketGroups: [],
    history: [
      { date: "2024-01-16", action: "Ticket Created", user: "System" },
      { date: "2024-01-16", action: "Assigned to Jane Smith", user: "Admin" }
    ]
  },
  {
    id: 3,
    ruleName: "Enclosure Rule",
    pvType: "ERC",
    violationsCount: 5,
    wavedCount: 0,
    fixedCount: 5,
    reviewer: "Mike Wilson",
    status: "Completed",
    createdBy: "System",
    dateCreated: "2024-01-10",
    violations: [
      { id: "v21", coordinates: { x: 100, y: 100 }, group: null, status: "Fixed" },
      { id: "v22", coordinates: { x: 200, y: 200 }, group: null, status: "Fixed" },
      { id: "v23", coordinates: { x: 300, y: 300 }, group: null, status: "Fixed" },
      { id: "v24", coordinates: { x: 400, y: 400 }, group: null, status: "Fixed" },
      { id: "v25", coordinates: { x: 500, y: 500 }, group: null, status: "Fixed" }
    ],
    ticketGroups: [],
    history: [
      { date: "2024-01-10", action: "Ticket Created", user: "System" },
      { date: "2024-01-11", action: "Assigned to Mike Wilson", user: "Admin" },
      { date: "2024-01-12", action: "Status changed to In Progress", user: "Mike Wilson" },
      { date: "2024-01-13", action: "Status changed to Completed", user: "Mike Wilson" }
    ]
  }
];