import React, { useState, useEffect } from 'react';
import styles from './ResponsiveStudentCard.module.css';

const ResponsiveStudentCard = ({ student }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div
      className={`${styles.container} ${isMobile ? styles.mobile : styles.desktop}`}
    >
      <div>
        <span className={styles.label}>Name:</span> {student.name}
      </div>
      <div>
        <span className={styles.label}>Age:</span> {student.age}
      </div>
      <div>
        <span className={styles.label}>Major:</span> {student.major}
      </div>
    </div>
  );
};

export default ResponsiveStudentCard;
