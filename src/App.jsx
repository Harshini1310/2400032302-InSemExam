import React from 'react';
import './index.css';
const ResponsiveStudentCard = ({ student }) => {
  const [isMobile, setIsMobile] = React.useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  React.useEffect(() => {
    let timeoutId = null;
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setIsMobile(window.innerWidth < 768);
      }, 150);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const containerStyle = {
    display: 'flex',
    flexDirection: isMobile ? 'column' : 'row',
    alignItems: isMobile ? 'flex-start' : 'center',
    border: '1px solid #ccc',
    padding: '16px',
    borderRadius: '8px',
    gap: '12px',
    maxWidth: '600px',
    margin: '16px auto',
    backgroundColor: '#f9f9f9',
  };

  const labelStyle = {
    fontWeight: 'bold',
  };

  return (
    <div style={containerStyle}>
      <div>
        <span style={labelStyle}>Name:</span> {student.name}
      </div>
      <div>
        <span style={labelStyle}>Age:</span> {student.age}
      </div>
      <div>
        <span style={labelStyle}>Major:</span> {student.major}
      </div>
    </div>
  );
};

const App = () => {
  const student = {
    name: 'Alice Johnson',
    age: 21,
    major: 'Computer Science',
  };

  return (
    <div>
      <h1>Student Profile</h1>
      <ResponsiveStudentCard student={student} />
    </div>
  );
};

export default App;
