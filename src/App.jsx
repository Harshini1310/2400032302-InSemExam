import React from 'react';
import ResponsiveStudentCard from "./components/ResponsiveStudentCard";

function App() {
  const student = { name: 'Alice Johnson', age: 21, major: 'Computer Science' };

  return (
    <div>
      <h1>Student Information</h1>
      <ResponsiveStudentCard student={student} />
    </div>
  );
}

export default App;
