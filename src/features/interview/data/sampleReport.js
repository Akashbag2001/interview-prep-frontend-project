// Development fallback so /interview/:interviewId renders before the
// interview service exists. Delete this file once the real fetch is wired.
export const sampleReport = {
  matchScore: 88,
  title: "Full Stack JavaScript Developer",
  technicalQuestions: [
    {
      question:
        "Can you explain how you implemented role-based access control (RBAC) in your previous dashboards?",
      intention:
        "To evaluate the candidate's understanding of secure application design, authentication, and authorization mechanisms required for modern web applications.",
      answer:
        "Discuss how user roles are defined in the database, how permissions are mapped to roles, and how protected routes and conditional UI rendering are managed on both the frontend and backend using middleware and custom hooks.",
    },
    {
      question:
        "How do you handle query optimization and indexing in PostgreSQL when dealing with large datasets like 500K+ records?",
      intention:
        "To test database management skills, query performance tuning, and ability to handle large scale data, aligning with the job description's requirement for PostgreSQL.",
      answer:
        "Mention analyzing query execution plans using EXPLAIN, creating proper B-tree or specialized indexes on frequently filtered/sorted columns, and utilizing asynchronous worker queues for heavy analytical workloads.",
    },
    {
      question:
        "What is your approach to structuring a scalable Node.js and Express.js backend application?",
      intention:
        "To assess backend architecture knowledge, separation of concerns, and maintainability.",
      answer:
        "Explain the layered architecture pattern (controllers, services, data access layers), modular routing, centralized error handling middleware, input validation using libraries like Joi or Zod, and environment configuration.",
    },
  ],
  behavioralQuestions: [
    {
      question:
        "Describe a time when you had to lead a small team or take ownership of a project under a tight deadline. How did you manage tasks?",
      intention:
        "To gauge leadership potential, project management skills, and ability to coordinate with cross-functional team members.",
      answer:
        "Use the STAR method. Describe the university hiring portal project where you led 4 engineers, explain how tasks were delegated based on strengths, how roadblocks were handled, and how the project was successfully delivered.",
    },
    {
      question:
        "How do you stay updated with new technologies, and can you give an example of how you applied a new tool to speed up your work?",
      intention:
        "To evaluate continuous learning, adaptability, and efficiency improvements.",
      answer:
        "Talk about participating in Hacktoberfest or exploring new AI tools, and highlight how you applied Agentic AI workflows to accelerate development delivery by 30% in your previous role.",
    },
  ],
  preparationPlan: [
    {
      day: 1,
      focus: "React.js, TypeScript, and State Management",
      tasks: [
        "Review advanced React patterns like custom hooks and context optimization.",
        "Brush up on TypeScript generics, interfaces, and strict typing best practices.",
        "Practice building responsive layouts using Tailwind CSS.",
      ],
      _id: "6b125fb06f5d112e7deaa69d",
    },
    {
      day: 2,
      focus: "Node.js, Express, and RESTful APIs",
      tasks: [
        "Review asynchronous programming in Node.js (Promises, async/await, event loop).",
        "Practice designing RESTful API endpoints with proper status codes and error handling.",
        "Review JWT and OAuth authentication flows.",
      ],
      _id: "6b125fb06f5d112e7deaa69e",
    },
    {
      day: 3,
      focus: "Databases (MongoDB & PostgreSQL)",
      tasks: [
        "Practice writing complex SQL queries, JOINs, and understanding indexing.",
        "Review MongoDB schema design principles and aggregation pipelines.",
        "Brush up on query optimization techniques.",
      ],
      _id: "6b125fb06f5d112e7deaa69f",
    },
    {
      day: 4,
      focus: "Testing and DevOps Basics",
      tasks: [
        "Review unit and integration testing concepts using Jest and React Testing Library.",
        "Refresh knowledge of Docker containers and Docker Compose.",
        "Go over basic CI/CD pipeline concepts.",
      ],
      _id: "6b125fb06f5d112e7deaa6a0",
    },
    {
      day: 5,
      focus: "Mock Interviews and Behavioral Prep",
      tasks: [
        "Prepare STAR-method responses for past leadership and project ownership experiences.",
        "Simulate a technical interview covering system design and full-stack problem solving.",
        "Review resume projects and key technical achievements.",
      ],
      _id: "6b125fb06f5d112e7deaa6a1",
    },
  ],
  skillGaps: [
    {
      skill: "Writing unit and integration tests",
      severity: "medium",
      _id: "6b125fb06f5d112e7deaa6a2",
    },
    {
      skill: "Advanced AWS deployment and cloud management",
      severity: "low",
      _id: "6b125fb06f5d112e7deaa6a3",
    },
    {
      skill: "Redis and Socket.IO production experience",
      severity: "low",
      _id: "6b125fb06f5d112e7deaa6a4",
    },
  ],
  user: "6ab619e94ef938123978ed39",
  _id: "6b125fb06f5d112e7deaa69c",
  createdAt: "2026-12-04T06:37:36.853Z",
  updatedAt: "2026-12-04T06:37:36.853Z",
};
