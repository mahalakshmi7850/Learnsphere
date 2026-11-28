const courses = {
    "C Programming": [
        ["Introduction", "C is a general purpose programming language.", '#include <stdio.h>\nint main() {\n printf("Hello World");\n return 0;\n}'],
        ["Variables", "Variables store values in memory.", "int age = 20;\nfloat mark = 90.5;"],
        ["Data Types", "C supports int, float, char and double.", "int a = 10;\nchar grade = 'A';"],
        ["Operators", "Operators perform calculations.", "int a=10,b=5;\nprintf(\"%d\",a+b);"],
        ["If Else", "Used for decision making.", "if(a>b) {\n printf(\"A is big\");\n} else {\n printf(\"B is big\");\n}"],
        ["Loops", "Loops repeat statements.", "for(int i=1;i<=5;i++) {\n printf(\"%d\",i);\n}"]
    ],

    "C++ Programming": [
        ["Introduction", "C++ is an object-oriented programming language.", "#include <iostream>\nusing namespace std;\nint main(){ cout << \"Hello\"; }"],
        ["Variables", "Variables store data.", "int age=20;\nstring name=\"Student\";"],
        ["Data Types", "Common types include int, float, char and double.", "int a=10;\nfloat b=5.5;"],
        ["Conditions", "Conditions help make decisions.", "if(a>10) {\n cout << \"Yes\";\n}"],
        ["Loops", "Loops repeat instructions.", "for(int i=1;i<=5;i++) {\n cout << i;\n}"]
    ],

    "Java": [
        ["Introduction", "Java is an object-oriented programming language.", "class Main {\n public static void main(String[] args) {\n System.out.println(\"Hello World\");\n }\n}"],
        ["Variables", "Variables store values.", "int age=20;\nString name=\"Student\";"],
        ["Data Types", "Java supports int, float, double, char and boolean.", "int a=10;\ndouble b=20.5;"],
        ["Operators", "Operators perform mathematical operations.", "int a=10,b=5;\nSystem.out.println(a+b);"],
        ["If Else", "Used for decision making.", "if(a>b) {\n System.out.println(\"A is big\");\n} else {\n System.out.println(\"B is big\");\n}"],
        ["Loops", "Loops execute code repeatedly.", "for(int i=1;i<=5;i++) {\n System.out.println(i);\n}"],
        ["Arrays", "Arrays store multiple values.", "int a[]={10,20,30};\nSystem.out.println(a[0]);"],
        ["Functions", "Methods are reusable blocks of code.", "static void show() {\n System.out.println(\"Hello\");\n}"]
    ],

    "Python": [
        ["Introduction", "Python is a beginner-friendly programming language.", "print('Hello World')"],
        ["Variables", "Variables store information.", "name='Student'\nage=20\nprint(name)"],
        ["Data Types", "Python supports int, float, string and boolean.", "a=10\nb=5.5\nname='Hello'"],
        ["Operators", "Operators perform calculations.", "a=10\nb=5\nprint(a+b)"],
        ["If Else", "Used for decision making.", "if age>=18:\n    print('Adult')\nelse:\n    print('Minor')"],
        ["Loops", "Loops repeat statements.", "for i in range(1,6):\n    print(i)"],
        ["Lists", "Lists store multiple values.", "numbers=[10,20,30]\nprint(numbers[0])"],
        ["Functions", "Functions organize reusable code.", "def add(a,b):\n    return a+b\nprint(add(5,3))"]
    ],

    "HTML": [
        ["Introduction", "HTML creates the structure of a web page.", "<h1>Welcome</h1>\n<p>Hello World</p>"],
        ["Headings", "HTML has six heading levels.", "<h1>Heading 1</h1>\n<h2>Heading 2</h2>"],
        ["Paragraph", "The p tag displays text paragraphs.", "<p>This is a paragraph.</p>"],
        ["Links", "The a tag creates links.", "<a href='https://google.com'>Google</a>"],
        ["Images", "The img tag displays images.", "<img src='photo.jpg' width='200'>"],
        ["Lists", "HTML supports ordered and unordered lists.", "<ul>\n<li>Java</li>\n<li>Python</li>\n</ul>"],
        ["Tables", "Tables display data in rows and columns.", "<table>\n<tr><th>Name</th></tr>\n<tr><td>Student</td></tr>\n</table>"],
        ["Forms", "Forms collect user information.", "<input type='text' placeholder='Name'>\n<button>Submit</button>"]
    ],

    "CSS": [
        ["Introduction", "CSS styles HTML web pages.", "body {\n background: lightblue;\n}"],
        ["Colors", "CSS changes text and background colors.", "h1 {\n color: blue;\n}"],
        ["Fonts", "CSS controls font size and style.", "p {\n font-size: 20px;\n}"],
        ["Borders", "Borders create outlines.", "div {\n border: 2px solid black;\n}"],
        ["Margin Padding", "Margin creates outside space and padding creates inside space.", "div {\n margin: 10px;\n padding: 20px;\n}"],
        ["Flexbox", "Flexbox arranges elements in rows or columns.", ".container {\n display: flex;\n}"],
        ["Grid", "Grid creates rows and columns.", ".container {\n display: grid;\n grid-template-columns: 1fr 1fr;\n}"]
    ],

    "JavaScript": [
        ["Introduction", "JavaScript adds interaction to websites.", "console.log('Hello World');"],
        ["Variables", "let and const declare variables.", "let name='Student';\nconst age=20;"],
        ["Operators", "Operators perform calculations.", "let a=10,b=5;\nconsole.log(a+b);"],
        ["Functions", "Functions are reusable blocks of code.", "function add(a,b) {\n return a+b;\n}\nconsole.log(add(5,3));"],
        ["Arrow Functions", "Arrow functions provide a shorter function syntax.", "const add = (a,b) => a+b;\nconsole.log(add(5,3));"],
        ["If Else", "Conditions control program execution.", "let age=20;\nif(age>=18) {\n console.log('Eligible');\n} else {\n console.log('Not Eligible');\n}"],
        ["Loops", "Loops repeat statements.", "for(let i=1;i<=5;i++) {\n console.log(i);\n}"],
        ["Arrays", "Arrays store multiple values.", "let numbers=[10,20,30];\nconsole.log(numbers[0]);"],
        ["DOM", "DOM allows JavaScript to change HTML elements.", "document.getElementById('demo').innerHTML='Hello';"],
        ["Events", "Events respond to user actions.", "function show() {\n alert('Button Clicked');\n}"]
    ]
};

const extraCourses = [
    "React JS", "SQL", "Artificial Intelligence",
    "Machine Learning", "Cyber Security", "Data Analytics",
    "Cloud Computing", "UI/UX Design", "MS Excel",
    "Power BI", "Digital Marketing"
];

extraCourses.forEach(name => {
    courses[name] = [
        ["Introduction", "Welcome to " + name + ". Learn the basic concepts and uses of this skill.", "Introduction to " + name],
        ["Fundamentals", "Understand the important fundamentals of " + name + ".", "Study the basic concepts."],
        ["Practical Learning", "Practice what you have learned with simple examples.", "Complete a beginner practice task."]
    ];
});

const courseList = document.getElementById("courseList");

Object.keys(courses).forEach(course => {
    courseList.innerHTML += `
        <div class="card">
            <h3>${course}</h3>
            <p>${courses[course].length} Lessons Available</p>
            <button onclick="openCourse('${course}')">
                Start Learning
            </button>
        </div>
    `;
});

let currentCourse = "";
let currentLesson = 0;

function openCourse(course) {
    currentCourse = course;
    currentLesson = 0;
    showLesson();
}

function showLesson() {
    const lesson = courses[currentCourse][currentLesson];

    document.getElementById("courseTitle").innerText = currentCourse;

    document.getElementById("lessonContent").innerHTML = `
        <h2>${currentCourse}</h2>
        <h3>Lesson ${currentLesson + 1}: ${lesson[0]}</h3>
        <p>${lesson[1]}</p>
        <h3>Example:</h3>
        <pre>${lesson[2].replace(/</g, "&lt;").replace(/>/g, "&gt;")}</pre>
        <p>Lesson ${currentLesson + 1} of ${courses[currentCourse].length}</p>
        <button onclick="previousLesson()" ${currentLesson === 0 ? "disabled" : ""}>Previous</button>
        <button onclick="nextLesson()">
        ${currentLesson === courses[currentCourse].length - 1 ? "Finish Course" : "Next Lesson"}
        </button>
    `;

    document.getElementById("lesson").scrollIntoView({
        behavior: "smooth"
    });
}

function nextLesson() {
    if(currentLesson < courses[currentCourse].length - 1) {
        currentLesson++;
        showLesson();
    } else {
        alert("Congratulations! Course Completed!");
    }
}

function previousLesson() {
    if(currentLesson > 0) {
        currentLesson--;
        showLesson();
    }
}

function showCourses() {
    document.getElementById("courses").scrollIntoView({
        behavior: "smooth"
    });
}