import React from "react";
import CourseCard from "./CourseCard";

function CoursesSection() {
  const courses = [
    {
      title: "Web Development",
      description: "Master HTML, CSS, and JavaScript from scratch",
      icon: "fa-code",
      isPaid: false,
      duration: "4 Weeks",
      enrollPath: "/web-enroll",
    },
    {
      title: "Data Science",
      description: "Learn data analysis and machine learning",
      icon: "fa-chart-line",
      isPaid: true,
      duration: "8 Weeks",
      enrollPath: "/data-enroll",
    },
    {
      title: "AI & Machine Learning",
      description: "Explore cutting-edge AI technologies",
      icon: "fa-robot",
      isPaid: false,
      duration: "6 Weeks",
      enrollPath: "/ai-enroll",
    },
    {
      title: "DB Management",
      description: "MySQL, Queries, and MongoDB",
      icon: "fa-database",
      isPaid: true,
      duration: "4 Weeks",
      enrollPath: "/db-enroll",
    },
    {
      title: "Computer Networks",
      description: "Learn Computer Networks and Networking",
      icon: "fa-network-wired",
      isPaid: false,
      duration: "8 Weeks",
      enrollPath: "/ccn-enroll",
    },
    {
      title: "Cloud Computing",
      description: "Managing Datas in Cloud and Cloud Storage",
      icon: "fa-cloud",
      isPaid: true,
      duration: "6 Weeks",
      enrollPath: "/cloud-enroll",
    },
    {
      title: "Cyber Security",
      description: "Make Secure System and Protection of System",
      icon: "fa-shield-alt",
      isPaid: false,
      duration: "12 Weeks",
      enrollPath: "/cyber-enroll",
    },
    {
      title: "Data Structure",
      description: "Collection, Storage and Manipulation of Data",
      icon: "fa-cogs",
      isPaid: true,
      duration: "12 Weeks",
      enrollPath: "/ds-enroll",
    },
    {
      title: "Programming",
      description: "C, Java and Python",
      icon: "fa-laptop-code",
      isPaid: true,
      duration: "12 Weeks",
      enrollPath: "/program-enroll",
    },
  ];

  // Group courses into rows of 3
  const rows = [];
  for (let i = 0; i < courses.length; i += 3) {
    rows.push(courses.slice(i, i + 3));
  }

  return (
    <section className="py-5" id="courses">
      <div className="container">
        <h2 className="text-center mb-5 text-dark">Featured Courses</h2>
        {rows.map((row, rowIndex) => (
          <div className="row g-4 mb-4" key={`row-${rowIndex}`}>
            {row.map((course, index) => (
              <CourseCard key={`course-${rowIndex}-${index}`} {...course} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export default CoursesSection;
