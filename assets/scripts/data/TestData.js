export const labels = [
  {
    id: "label-work",
    name: "Work",
    color: "#4F8EF7",
    order: 0
  },
  {
    id: "label-personal",
    name: "Personal",
    color: "#A77BDB",
    order: 1
  },
  {
    id: "label-shopping",
    name: "Shopping",
    color: "#35A879",
    order: 2
  }
];


export const lists = [
  {
    id: "list-groceries",
    name: "Groceries",
    labelIds: ["label-shopping", "label-personal"],
    status: "active",
    createdAt: 1765000000000,
    updatedAt: 1765000000000,
    type: "list"
  },
  {
    id: "list-project",
    name: "Project ideas",
    labelIds: ["label-work"],
    status: "active",
    createdAt: 1765000000000,
    updatedAt: 1765000000000,
    type: "list"
  },
  {
    id: "list-books",
    name: "Books to read",
    labelIds: ["label-personal"],
    status: "active",
    createdAt: 1765000000000,
    updatedAt: 1765000000000,
    type: "list"
  },
  {
    id: "list-old",
    name: "Old projects",
    labelIds: ["label-work"],
    status: "archived",
    createdAt: 1764000000000,
    updatedAt: 1764000000000,
    type: "list"
  },
  {
    id: "list-deleted",
    name: "Old shopping list",
    labelIds: ["label-shopping"],
    status: "deleted",
    createdAt: 1763000000000,
    updatedAt: 1763000000000,
    type: "list"
  }
];


export const sections = [
  {
    id: "section-vegetables",
    listId: "list-groceries",
    name: "Vegetables",
    collapsed: false,
    order: 0
  },
  {
    id: "section-dairy",
    listId: "list-groceries",
    name: "Dairy",
    collapsed: true,
    order: 1
  },
  {
    id: "section-other",
    listId: "list-groceries",
    name: "Other",
    collapsed: false,
    order: 2
  },
  {
    id: "section-projects",
    listId: "list-project",
    name: "Ideas",
    collapsed: false,
    order: 0
  }
];


export const entries = [
  {
    id: "entry-tomatoes",
    listId: "list-groceries",
    sectionId: "section-vegetables",
    name: "Tomatoes",
    note: "Bio, from lidl, 10pack",
    imageIds: ["image-001", "image-002", "image-003", "image-004"],
    count: 0,
    completed: false,
    favorite: false,
    status: "active",
    createdAt: 1765000000000,
    updatedAt: 1765000000000,
    type: "entry",
  },
  {
    id: "entry-cucumber",
    listId: "list-groceries",
    sectionId: "section-vegetables",
    name: "Cucumber",
    note: "",
    imageIds: ["image-005", "image-006"],
    favorite: false,
    count: 3,
    completed: false,
    status: "active",
    createdAt: 1765000000000,
    updatedAt: 1765000000000,
    type: "entry",
  },
  {
    id: "entry-milk",
    listId: "list-groceries",
    sectionId: "section-dairy",
    name: "Milk",
    note: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.",
    imageIds: ["image-007"],
    favorite: true,
    count: 0,
    completed: false,
    status: "active",
    createdAt: 1765000000000,
    updatedAt: 1765000000000,
    type: "entry",
  },
  {
    id: "entry-butter",
    listId: "list-groceries",
    sectionId: "section-dairy",
    name: "Butter",
    note: "This is a note",
    favorite: true,
    imageIds: [],
    count: 0,
    completed: true,
    status: "active",
    createdAt: 1765000000000,
    updatedAt: 1765000000000,
    type: "entry",
  },
  {
    id: "entry-bread",
    listId: "list-groceries",
    sectionId: null,
    name: "Bread",
    note: "kkkkkkkkkkkkk kkkkkkkkkkkkkkkkkkkkkk kkkkkkkkkkkkkkkkkkkkkkk kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk",
    imageIds: [],
    count: 0,
    completed: false,
    status: "active",
    createdAt: 1765000000000,
    updatedAt: 1765000000000,
    type: "entry",
    favorite: false,
  },
  {
    id: "entry-website",
    listId: "list-project",
    sectionId: "section-projects",
    name: "Redesign website",
    note: "",
    imageIds: [],
    count: 0,
    favorite: false,
    completed: false,
    status: "active",
    createdAt: 1765000000000,
    updatedAt: 1765000000000,
    type: "entry",
  },
  {
    id: "entry-old",
    listId: "list-old",
    sectionId: null,
    name: "Old task",
    note: "",
    imageIds: [],
    count: 0,
    favorite: false,
    completed: false,
    status: "archived",
    createdAt: 1764000000000,
    updatedAt: 1764000000000,
    type: "entry",
  }
];

export const images = [
  {
    id: "image-001",
    file: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
  },
  {
    id: "image-002",
    file: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200",
  },
  {
    id: "image-003",
    file: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1200",
  },
  {
    id: "image-004",
    file: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200",
  },
  {
    id: "image-005",
    file: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1200",
  },
  {
    id: "image-006",
    file: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1200",
  },
  {
    id: "image-007",
    file: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200",
  },
  {
    id: "image-008",
    file: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200",
  },
  {
    id: "image-009",
    file: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1200",
  },
  {
    id: "image-010",
    file: "https://images.unsplash.com/photo-1511497584788-876760111969?w=1200",
  },
  {
    id: "image-011",
    file: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200",
  },
  {
    id: "image-012",
    file: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
  },
];

export const ordering = {
  // Label tab order
  labels: [
    "label-work",
    "label-personal",
    "label-shopping"
  ],

  // Default order across all lists
  allLists: [
    "list-groceries",
    "list-project",
    "list-books",
    "list-old",
    "list-deleted"
  ],

  // Custom ordering per label
  // Missing labels inherit allLists order
  labelLists: {
    "label-shopping": [
      "list-groceries"
    ]
  },

  // Section ordering per list
  sections: {
    "list-groceries": [
      "section-vegetables",
      "section-dairy",
      "section-other"
    ],

    "list-project": [
      "section-projects"
    ]
  },

  // Entry ordering per section
  entries: {
    "section-vegetables": [
      "entry-tomatoes",
      "entry-cucumber"
    ],

    "section-dairy": [
      "entry-milk",
      "entry-butter"
    ],

    "section-projects": [
      "entry-website"
    ],

    // Entries without a section
    "list-groceries": [
      "entry-bread"
    ]
  }
};