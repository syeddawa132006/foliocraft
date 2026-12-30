/* ==========================================================================
   sample-data.js - an invented student, used only to show templates in the
   gallery. It is never saved, so it cannot mix with the user's own details.
   It has the same shape as the object from getData() in store.js.
   ========================================================================== */

const SAMPLE_DATA = {
  personal: {
    name: "Sara Ahmed",
    title: "Computer Science Student",
    bio: "I enjoy building simple, useful websites. I am looking for a summer internship in web development.",
    photoUrl: "" // no photo, so the initials are shown and no internet is needed
  },
  skills: ["HTML", "CSS", "JavaScript", "Python", "Figma", "Teamwork"],
  projects: [
    {
      title: "Library Website",
      description: "A site where students can search for books and reserve them online.",
      link: "https://example.com/library"
    },
    {
      title: "Study Planner",
      description: "A planner that reminds students about deadlines and exams.",
      link: "https://example.com/planner"
    }
  ],
  education: [
    { degree: "BS Computer Science", institute: "City University", year: "2023 - 2027" },
    { degree: "Intermediate in Computer Science", institute: "City College", year: "2021 - 2023" }
  ],
  contact: {
    email: "sara@example.com",
    phone: "5550100",
    linkedin: "https://example.com/linkedin",
    github: "https://example.com/github"
  }
};
