import type { Project } from "./types";

/**
 * Personal and academic engineering projects. These are not customer-facing products;
 * those live in `products.ts`. Screenshots are 3360×2100 and served through next/image.
 */
export const projects: Project[] = [
  {
    slug: "shelvify",
    name: "Shelvify",
    summary: "Django inventory management system with JWT authentication and role-based access for admins, managers and staff.",
    description:
      "Shelvify is a Django-based inventory management system built for secure, scalable inventory tracking. It uses JWT authentication and role-based access control for admins, managers and staff, and covers task assignment, real-time inventory updates and analytics. It is containerized with Docker and deployed on PythonAnywhere over HTTPS.",
    repoUrl: "https://github.com/vtbossss/Shelvify",
    liveUrl: "https://shelvify.pythonanywhere.com",
    image: { src: "/images/projects/shelvify.png", alt: "Shelvify screenshot", width: 3360, height: 2100 },
    stack: ["Django", "JWT", "RBAC", "Docker", "PythonAnywhere"],
  },
  {
    slug: "triv",
    name: "TRIV",
    summary: "Real-time soil and vegetation health dashboard for precision farming, streamed over Kafka and WebSockets.",
    description:
      "TRIV (Trends and Real-Time Interactive Visualization) is a Django web platform that gives real-time insight into soil and vegetation health for precision farming. It pulls data from APIs such as Agromonitoring, streams live weather data with Kafka and WebSockets, and uses Three.js for 3D views of indices like NDVI.",
    repoUrl: "https://github.com/vtbossss/TRIV",
    image: { src: "/images/projects/triv.png", alt: "TRIV screenshot", width: 3360, height: 2100 },
    stack: ["WebSockets", "Kafka", "Redis", "Django", "Docker"],
  },
  {
    slug: "seenema-api",
    name: "SEENEMA API",
    summary: "REST API for movie watchlists with JWT auth and Swagger docs.",
    description:
      "SEENEMA API is a RESTful API for managing movie watchlists, built with Django REST Framework. It has JWT-based authentication and Swagger documentation, and is deployed on PythonAnywhere.",
    repoUrl: "https://github.com/vtbossss/SEE-NEMA-API",
    liveUrl: "https://seenema.pythonanywhere.com/api/",
    image: { src: "/images/projects/seenema-api.png", alt: "SEENEMA API screenshot", width: 3360, height: 2100 },
    stack: ["Django REST Framework", "JWT", "Swagger", "PythonAnywhere"],
  },
  {
    slug: "rule-engine-api",
    name: "Rule Engine API",
    summary: "Eligibility rules evaluated dynamically through an abstract syntax tree.",
    description:
      "The Rule Engine API determines user eligibility from rules over attributes such as age and income. Built with Django REST Framework, it evaluates rules through an Abstract Syntax Tree so they can be created and changed without code changes.",
    repoUrl: "https://github.com/vtbossss/ZeotapA1",
    image: { src: "/images/projects/rule-engine.png", alt: "Rule Engine API screenshot", width: 3360, height: 2100 },
    stack: ["Django REST Framework", "JWT", "AST"],
  },
  {
    slug: "weather-monitoring",
    name: "Realtime Weather Monitoring",
    summary: "Weather data pipeline with daily summaries, custom alerts and server-sent events.",
    description:
      "A system that processes real-time weather data from the OpenWeatherMap API and presents daily summaries. Built with Django and Celery for background tasks, it pushes live updates with server-sent events and supports custom alerts.",
    repoUrl: "https://github.com/vtbossss/ZeotapA2",
    image: { src: "/images/projects/weather-monitoring.png", alt: "Realtime Weather Monitoring screenshot", width: 3360, height: 2100 },
    stack: ["Django", "Celery", "Redis", "SSE", "Docker"],
  },
  {
    slug: "how-to-fit",
    name: "How To Fit",
    summary: "Fitness web app with BMI, macro and calorie calculators and diet plans.",
    description:
      "How To Fit is a fitness app with calculators for BMI, macros and calories, plus personalized diet plans and user authentication. Built with Django and Bootstrap, containerized with Docker and deployed on PythonAnywhere.",
    repoUrl: "https://github.com/vtbossss/htf-fitness-web-application--Django-project",
    liveUrl: "https://vtbossss.pythonanywhere.com",
    image: { src: "/images/projects/how-to-fit.png", alt: "How To Fit screenshot", width: 3360, height: 2100 },
    stack: ["Django", "Docker", "SQLite", "Bootstrap"],
  },
  {
    slug: "security-dbms",
    name: "Security DBMS",
    summary: "Database management tool for security records, with CRUD operations and no SQL required.",
    description:
      "Security DBMS is a database management system for security records, built with Python and MySQL Connector. It supports CRUD operations without requiring SQL knowledge and is deployed on PythonAnywhere.",
    repoUrl: "https://github.com/vtbossss/SecurityManagement",
    image: { src: "/images/projects/security-dbms.png", alt: "Security DBMS screenshot", width: 3360, height: 2100 },
    stack: ["Python", "MySQL", "MySQL Connector (ODBC)"],
  },
];
