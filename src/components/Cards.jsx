import React, { useState } from "react";
import Card from "./Card";

function Cards({ courses, category }) {
  const [likedCourses, setLikedCourses] = useState([]);

  const getCourses = () => {
    if (category === "All") {
      let allCourses = [];
      Object.values(courses).forEach((array) => {
        array.forEach((courseData) => {
          allCourses.push(courseData);
        });
      });
      return allCourses;
    } else {
      return courses[category];
    }
  };

  const list = getCourses() || [];

  return (
    <div>
      {list.length === 0 ? (
        <div class="flex flex-col items-center justify-center py-20">
          <div class="h-48 w-48 rounded-2xl overflow-hidden shadow-xl shadow-black/20 ring-1 ring-gray-200">
            <img
              src="https://userway.org/blog/wp-content/uploads/2024/03/The-404-Page_-How-To-Turn-a-404-Error-Into-a-Win-for-Your-Website.jpg"
              alt="No data"
              class="h-full w-full object-cover"
            />
          </div>
          <h2 class="mt-6 text-2xl font-semibold text-gray-800">
            No Courses Found
          </h2>
        </div>
      ) : (
        <div className="flex flex-wrap justify-center gap-4 mb-4">
          {list.map((course) => (
            <Card
              key={course.id}
              course={course}
              likedCourses={likedCourses}
              setLikedCourses={setLikedCourses}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Cards;
