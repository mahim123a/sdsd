document.addEventListener('DOMContentLoaded', function() {
    const courses = [
        {
            code: 'CSI 101',
            title: 'Introduction to Programming',
            instructor: 'Dr. Rahman Ahmed',
            description: 'Fundamental concepts of programming, algorithms, and data structures.',
            weeks: 16,
            credits: 3
        },
        {
            code: 'MAT 201',
            title: 'Calculus II',
            instructor: 'Prof. Sarah Khan',
            description: 'Advanced topics in integral calculus, sequences, and series.',
            weeks: 16,
            credits: 3
        },
        {
            code: 'PHY 301',
            title: 'Physics I',
            instructor: 'Dr. Mohammad Ali',
            description: 'Core concepts of classical mechanics, thermodynamics, and optics.',
            weeks: 16,
            credits: 3
        },
        {
            code: 'ENG 101',
            title: 'Academic Writing',
            instructor: 'Ms. Fatima Begum',
            description: 'Advanced academic writing skills, research methodology, and presentation techniques.',
            weeks: 16,
            credits: 2
        },
        {
            code: 'CSI 201',
            title: 'Data Structures',
            instructor: 'Dr. Karim Hassan',
            description: 'Linear and non-linear data structures, algorithms, and complexity analysis.',
            weeks: 16,
            credits: 3
        },
        {
            code: 'ISL 101',
            title: 'Islamic Studies',
            instructor: 'Maulana Abdul Malik',
            description: 'Fundamental teachings of Islam, Quran, Hadith, and Islamic civilization.',
            weeks: 16,
            credits: 2
        }
    ];

    const courseList = document.getElementById('courseList');
    const searchInput = document.getElementById('courseSearch');

    function renderCourses(courseArray) {
        courseList.innerHTML = '';
        if (courseArray.length === 0) {
            courseList.innerHTML = '<p style="text-align: center; color: var(--light-text-color);">No courses found matching your search.</p>';
            return;
        }
        courseArray.forEach(course => {
            const courseCard = document.createElement('div');
            courseCard.className = 'course-card';
            courseCard.innerHTML = `
                <div class="course-header">
                    <div class="course-info">
                        <h4>${course.title}</h4>
                        <p class="instructor">Instructor: ${course.instructor}</p>
                    </div>
                    <span class="course-code">${course.code}</span>
                </div>
                <div class="course-details">
                    <p>${course.description}</p>
                </div>
                <div class="course-footer">
                    <div class="info-item">
                        <i class="fa-solid fa-clock"></i> <strong>${course.weeks}</strong> weeks
                    </div>
                    <div class="info-item">
                        <i class="fa-solid fa-credit-card"></i> <strong>${course.credits}</strong> credits
                    </div>
                    <button>View Course</button>
                </div>
            `;
            courseList.appendChild(courseCard);
        });
    }

    // Initial render
    renderCourses(courses);

    // Search functionality
    searchInput.addEventListener('keyup', function(event) {
        const query = event.target.value.toLowerCase();
        const filteredCourses = courses.filter(course =>
            course.title.toLowerCase().includes(query) ||
            course.instructor.toLowerCase().includes(query) ||
            course.code.toLowerCase().includes(query)
        );
        renderCourses(filteredCourses);
    });
});