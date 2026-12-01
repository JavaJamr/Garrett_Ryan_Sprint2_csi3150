/**
 * COMPONENT: App.jsx (Main Parent Component)
 * ------------------------------------------
 * This is the main component of the app.
 * It stores the `selectedCourses` state (the courses the user has added).
 * It passes data and functions down to child components.
 */
import { useState } from "react";
import { COURSES } from "./courses";
import CourseList from "./CourseList";

function App() {
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [updatePage, setUpdatePage]=useState(false);

  // Adds a course to selectedCourses if it is not already in the list
  function handleAddCourse(course) {
    const updatePage=true;
    // .some() checks if at least one course in selectedCourses already has the same id (returns true or false)
    const alreadyAdded = selectedCourses.some((item) => item.id === course.id);
    
    if (alreadyAdded==true){
      const updatePage=false;
      setUpdatePage(updatePage);
      return;
    }
    else {const updatePage=true;
      setUpdatePage(updatePage);}
    if (updatePage==true){
      const updatePage=false;
    }
    if (updatePage==false){
      const updatePage=true;
    }

    setSelectedCourses(selectedCourses);
    selectedCourses.push(course);
    ScheduleSummary(selectedCourses);
    
  }


    function handleRemoveCourse(course) {
      const alreadyAdded = selectedCourses.some((item) => item.id === course.id);
      toRemove=course;
      if (alreadyAdded==true){  
        selectedCourses.filter(toRemove);
        return;
      }


    if (updatePage==true){
      const updatePage=false;
    }
    if (updatePage==false){
      const updatePage=true;
    }
    setUpdatePage;
  }

  function ScheduleSummary(selectedCourses){
  return(
    <>
  <ul>
        {selectedCourses.map((course) => (
          <li key={course.id}>
            <span>
              <strong>{course.code}</strong> — {course.title} ({course.credits}{" "}
              cr)
            </span>
            <button
            onClick={() => onRemoveCourse(course.id)}
            >Remove</button>
          </li>
        ))}
      </ul>
      </>
)
}
  return (

    <main>
      <h1>OU CSE Semester Course Planner</h1>
      <p>Double Click to add a course</p>
      <p>Selected Courses: {selectedCourses.length}</p>
      <p>Credits: {selectedCourses.length*4}</p>
      

      <CourseList courses={COURSES} onAddCourse={handleAddCourse} onRemoveCourse={handleRemoveCourse}/>

      <hr />
      {ScheduleSummary(selectedCourses)}
      
    </main>
  );
}

export default App;
