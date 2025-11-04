import React from "react";
import { useNavigate } from "react-router-dom";

function CourseCard({
  title,
  description,
  icon,
  isPaid,
  duration,
  enrollPath,
}) {
  const navigate = useNavigate();

  return (
    <div className="col-md-4">
      <div className="card course-card text-white">
        <div className="card-body text-center">
          <i className={`fas ${icon} feature-icon`}></i>
          <h3 className="card-title mb-3">{title}</h3>
          <p className="card-text mb-4">{description}</p>
          <div className="d-flex justify-content-between mb-3">
            <span
              className={`${isPaid ? "text-danger" : "text-success"} fw-bold`}
            >
              {isPaid ? "Paid" : "Free"}
            </span>
            <span className="text-info">{duration}</span>
          </div>
          <button
            onClick={() => navigate(enrollPath)}
            className="btn btn-sky-blue w-100"
          >
            Enroll Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default CourseCard;
