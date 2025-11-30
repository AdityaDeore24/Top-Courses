import React from "react";
import { FcLike } from "react-icons/fc";
import { toast } from "react-toastify";
import { FcLikePlaceholder } from "react-icons/fc";

function Card({ course, likedCourses, setLikedCourses }) {
  const clickHandler = () => {
    if (likedCourses.includes(course.id)) {
      setLikedCourses((prev) => prev.filter((cid) => cid !== course.id));
      toast.warning("Like Removed!");
    } else {
      if (likedCourses.length === 0) {
        setLikedCourses([course.id]);
      } else {
        setLikedCourses((prev) => [...prev, course.id]);
      }
      toast.success("Liked Successfully");
    }
  };

  return (
    <div className="w-[300px] rounded-xl bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 border border-indigo-100 shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden">
      {/* Image */}
      <div className="relative group">
        <img
          src={course.image.url}
          alt={course.image.alt}
          className="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />

        {/* Like Button */}
        <button
          onClick={clickHandler}
          className="absolute right-3 -bottom-5 w-12 h-12 rounded-full bg-white shadow-lg grid place-items-center transition-transform duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          aria-label={likedCourses.includes(course.id) ? "Unlike" : "Like"}
        >
          {likedCourses.includes(course.id) ? (
            <FcLike fontSize="1.6rem" />
          ) : (
            <FcLikePlaceholder fontSize="1.6rem" />
          )}
        </button>
      </div>

      {/* Content */}
      <div className="p-4 pt-6">
        <p className="text-slate-900 font-semibold text-lg leading-6 line-clamp-2">
          {course.title}
        </p>

        <p className="mt-2 text-slate-700 text-sm leading-relaxed">
          {course.description.length > 100
            ? `${course.description.substring(0, 100)}...`
            : course.description}
        </p>

        {/* CTA */}
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs font-medium text-slate-600">Course</span>
          <button
            className="text-sm font-medium rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white px-3 py-1 shadow-md transition-transform duration-300 hover:scale-105"
          >
            View
          </button>
        </div>
      </div>
    </div>
  );
}

export default Card;
