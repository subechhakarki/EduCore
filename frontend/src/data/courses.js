// Sample courses for the home page (not loaded from the backend yet)
import htmlCss from "../assets/courses/html-css.jpg";
import javascript from "../assets/courses/javascript.jpg";
import nodeExpress from "../assets/courses/node-express.jpg";

export const courses = [
  {
    id: 1,
    title: "HTML & CSS Basics",
    instructor: "Anita Shrestha",
    category: "Programming",
    series: "Full-Stack Web Development",
    part: "Part 1 of 3",
    image: htmlCss,
    seatsLeft: 2,
    totalSeats: 30,
    lessons: 6,
    duration: "4h 10m",
  },
  {
    id: 2,
    title: "JavaScript Fundamentals",
    instructor: "Anita Shrestha",
    category: "Programming",
    series: "Full-Stack Web Development",
    part: "Part 2 of 3",
    requires: "HTML & CSS Basics",
    image: javascript,
    seatsLeft: 6,
    totalSeats: 30,
    lessons: 6,
    duration: "5h 20m",
  },
  {
    id: 3,
    title: "Node.js & Express APIs",
    instructor: "Anita Shrestha",
    category: "Programming",
    series: "Full-Stack Web Development",
    part: "Part 3 of 3",
    requires: "JavaScript Fundamentals",
    image: nodeExpress,
    seatsLeft: 18,
    totalSeats: 30,
    lessons: 6,
    duration: "6h 05m",
  },
  {
    id: 4,
    title: "UI Design Principles",
    instructor: "Rohan Mehta",
    category: "Design",
    series: "Standalone courses",
    image: nodeExpress,
    seatsLeft: 0,
    totalSeats: 30,
    lessons: 6,
    duration: "3h 40m",
  },
  {
    id: 5,
    title: "Business Analytics Fundamentals",
    instructor: "Rohan Mehta",
    category: "Business",
    series: "Standalone courses",
    image: javascript,
    seatsLeft: 13,
    totalSeats: 30,
    lessons: 6,
    duration: "4h 30m",
  },
];

export const featuredSeries = {
  title: "Full-Stack Web Development",
  courses: ["HTML & CSS Basics", "JavaScript Fundamentals", "Node.js & Express APIs"],
};

export const stats = [
  { value: 5, label: "Published courses" },
  { value: 3, label: "Categories" },
  { value: 84, label: "Active enrollments" },
  { value: 12, label: "Certificates issued" },
];
