import htmlCss from "../assets/courses/html-css.jpg";
import javascript from "../assets/courses/javascript.jpg";
import nodeExpress from "../assets/courses/node-express.jpg";

// Courses from the backend have no picture yet, so each one gets
// one of the three sample images based on its id
const images = [htmlCss, javascript, nodeExpress];

export function courseImage(course) {
  return images[(course.id - 1) % images.length];
}
