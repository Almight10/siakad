export const courses = [
  {
    id: 'CS101',
    name: 'Introduction to Computer Science',
    description: 'A foundational course on programming principles and computer science concepts.',
    instructor: 'Dr. Alan Turing',
    schedule: 'Mon/Wed/Fri 10:00-11:00',
    image: 'course-1',
  },
  {
    id: 'DS202',
    name: 'Data Science Fundamentals',
    description: 'Explore the basics of data analysis, visualization, and machine learning.',
    instructor: 'Dr. Ada Lovelace',
    schedule: 'Tue/Thu 13:00-14:30',
    image: 'course-2',
  },
  {
    id: 'WD303',
    name: 'Advanced Web Development',
    description: 'Deep dive into modern web technologies, frameworks, and responsive design.',
    instructor: 'Dr. Tim Berners-Lee',
    schedule: 'Mon/Wed 15:00-16:30',
    image: 'course-3',
  },
  {
    id: 'AI404',
    name: 'Artificial Intelligence',
    description: 'Learn about AI algorithms, neural networks, and their applications.',
    instructor: 'Dr. Geoffrey Hinton',
    schedule: 'Tue/Thu 9:00-10:30',
    image: 'course-4',
  },
  {
    id: 'SE505',
    name: 'Software Engineering Principles',
    description: 'A comprehensive study of software development lifecycle and methodologies.',
    instructor: 'Dr. Grace Hopper',
    schedule: 'Fri 13:00-16:00',
    image: 'course-5',
  },
  {
    id: 'CYB606',
    name: 'Cybersecurity Essentials',
    description: 'An overview of network security, cryptography, and ethical hacking.',
    instructor: 'Dr. Kevin Mitnick',
    schedule: 'Mon/Wed 11:00-12:00',
    image: 'course-6',
  },
];

export const enrollments = [
  courses[0],
  courses[2],
];

export const grades = [
  { courseName: 'Introduction to Computer Science', grade: 'A', instructor: 'Dr. Alan Turing' },
  { courseName: 'Advanced Web Development', grade: 'B+', instructor: 'Dr. Tim Berners-Lee' },
  { courseName: 'Calculus I', grade: 'A-', instructor: 'Dr. Isaac Newton' },
];

export type Course = typeof courses[0];
export type Grade = typeof grades[0];
