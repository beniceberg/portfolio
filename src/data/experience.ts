export type ExperienceHighlight = {
  description: string
  tags?: string[]
}

export type ExperienceItem = {
  id: string
  company: string
  role: string
  location: string
  start: string
  end: string | null
  highlights: ExperienceHighlight[]
}

export const experience: ExperienceItem[] = [
  {
    id: "capgemini-2024",
    company: "Capgemini",
    role: "Cloud Engineer Consultant",
    location: "Utrecht, Netherlands",
    start: "08/2024",
    end: null,
    highlights: [],
  },
  {
    id: "mckinsey",
    company: "McKinsey & Company",
    role: "Cloud Engineer - Consultant",
    location: "Amsterdam, North Holland, Netherlands",
    start: "11/2022",
    end: "10/2024",
    highlights: [],
  },
  {
    id: "accenture",
    company: "Accenture the Netherlands",
    role: "Cloud Migration & Implementation Associate Manager",
    location: "Amsterdam, North Holland, Netherlands",
    start: "08/2021",
    end: "10/2022",
    highlights: [],
  },
  {
    id: "ikea",
    company: "IKEA (for Capgemini)",
    role: "Cloud Engineer",
    location: "Malmö, Sweden",
    start: "08/2019",
    end: "05/2021",
    highlights: [
      {
        description:
          "Create highly scalable (data consuming and data transforming) event-driven asynchronous micro-services which communicate via a flexible, reliable, real-time messaging service.",
        tags: ["Google Cloud Platform", "Express.js", "PubSub"],
      },
      {
        description:
          "Develop and architect a React GUI to improve user experience for use in an enterprise level application.",
        tags: ["React", "Redux"],
      },
      {
        description:
          "Write unit, integration and end-to-end tests for React components and micro-services.",
        tags: ["Jest", "React"],
      },
    ],
  },
  {
    id: "capgemini-2019",
    company: "Capgemini",
    role: "Software Engineering Consultant",
    location: "Utrecht, Netherlands",
    start: "05/2019",
    end: "07/2021",
    highlights: [
      {
        description:
          'Design and develop "Battle of the Clouds", a live and interactive presentation (on Teqnation 2019) and stress test the limits of AWS Lambda, GCP Cloud Functions and Azure Functions.',
        tags: [
          "React",
          "Next.js",
          "Express.js",
          "Socket.io",
          "Amazon Web Services",
          "Google Cloud Platform",
          "Microsoft Azure",
        ],
      },
      {
        description:
          "Develop React Hooks components for Capgemini's Open Marketplace initiative which used Open Banking and connects multiple external vendor through Mulesoft API's to visualise your finances in one dashboard. Write unit - and snapshot tests.",
        tags: ["React", "Redux", "RxJS", "Jest", "Amazon Web Services", "Mulesoft"],
      },
    ],
  },
  {
    id: "psngr",
    company: "psngr",
    role: "Frontend Developer",
    location: "Amsterdam, the Netherlands",
    start: "08/2018",
    end: "04/2019",
    highlights: [
      {
        description:
          "Develop pixel-perfect, reusable React components for use in an enterprise level application.",
        tags: ["React", "Redux"],
      },
    ],
  },
]
