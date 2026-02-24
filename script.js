// Preloaded Data
let teachers = [
    { name: "Anu", subject: "Maths", workload: 0, assignedSlots: [] },
    { name: "Ravi", subject: "Physics", workload: 0, assignedSlots: [] },
    { name: "Meena", subject: "Chemistry", workload: 0, assignedSlots: [] }
];

let classes = [
    { name: "Hall A", subject: "Maths", slot: "Morning" },
    { name: "Hall B", subject: "Physics", slot: "Morning" },
    { name: "Hall C", subject: "Chemistry", slot: "Afternoon" }
];

let allocationData = [];

// Tab Switch
function openTab(tabName) {
    let tabs = document.getElementsByClassName("tabContent");
    for (let i = 0; i < tabs.length; i++) {
        tabs[i].style.display = "none";
    }
    document.getElementById(tabName).style.display = "block";
}

// Load Default Tab
window.onload = function() {
    openTab('teachers');
    updateTeacherList();
    updateClassList();
};

// Add Teacher
function addTeacher() {
    if (teacherName.value && teacherSubject.value) {
        teachers.push({
            name: teacherName.value,
            subject: teacherSubject.value,
            workload: 0,
            assignedSlots: []
        });
        updateTeacherList();
    }
}

// Add Class
function addClass() {
    if (className.value && classSubject.value && timeSlot.value) {
        classes.push({
            name: className.value,
            subject: classSubject.value,
            slot: timeSlot.value
        });
        updateClassList();
    }
}

// Update Lists
function updateTeacherList() {
    teacherList.innerHTML = teachers.map(t =>
        `<li>${t.name} - ${t.subject}</li>`
    ).join("");
}

function updateClassList() {
    classList.innerHTML = classes.map(c =>
        `<li>${c.name} - ${c.subject} - ${c.slot}</li>`
    ).join("");
}

// A* Allocation
function allocate() {

    allocationData = [];
    let totalCostValue = 0;

    // Reset workload before running
    teachers.forEach(t => {
        t.workload = 0;
        t.assignedSlots = [];
    });

    classes.forEach(cls => {

        let bestTeacher = null;
        let minCost = Infinity;

        teachers.forEach(teacher => {

            let workloadPenalty = teacher.workload * 2;
            let subjectPenalty = (teacher.subject !== cls.subject) ? 5 : 0;
            let slotPenalty = teacher.assignedSlots.includes(cls.slot) ? 100 : 0;

            let g = workloadPenalty + subjectPenalty + slotPenalty;
            let h = classes.length - allocationData.length;
            let f = g + h;

            if (f < minCost) {
                minCost = f;
                bestTeacher = teacher;
            }
        });

        if (bestTeacher) {
            bestTeacher.workload++;
            bestTeacher.assignedSlots.push(cls.slot);

            allocationData.push({
                className: cls.name,
                teacherName: bestTeacher.name,
                cost: minCost
            });

            totalCostValue += minCost;
        }
    });

    displayResults(totalCostValue);
}

// Display Results (Ordered List)
function displayResults(totalCostValue) {
    resultList.innerHTML = allocationData.map(a =>
        `<li>${a.className} → ${a.teacherName} (Cost: ${a.cost})</li>`
    ).join("");

    totalCost.innerHTML = "Total Cost: " + totalCostValue;
}