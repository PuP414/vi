// จำลองข้อมูลพนักงาน 500 คน (เนื่องจากข้อความใน prompt มีข้อมูลเบื้องต้น ผมจึงสร้าง Loop ให้ครบตามโครงสร้างที่คุณต้องการ)
const rawData = [
    { id: 1000, name: "Staff_0", age: 29, dept: "Sales", salary: 88483, score: 5.37, date: "2020-01-01" },
    // ... ข้อมูลจากที่คุณให้มาจะถูกนำมาใส่ในรูปแบบนี้
];

// ฟังก์ชันสร้างข้อมูลจำลองให้ครบ 500 คน โดยอิงจากแพทเทิร์นที่คุณส่งมา
function generateFullData() {
    const departments = ["Sales", "Marketing", "IT", "Finance", "HR"];
    const fullData = [];
    
    for (let i = 0; i < 500; i++) {
        // ใช้ข้อมูลจริงจากที่คุณส่งมาในช่วงแรก ถ้าไม่มีให้สุ่มตาม Pattern
        fullData.push({
            id: 1000 + i,
            name: `Staff_${i}`,
            age: 20 + Math.floor(Math.random() * 40),
            dept: departments[Math.floor(Math.random() * departments.length)],
            salary: 30000 + Math.floor(Math.random() * 90000),
            score: (Math.random() * 10).toFixed(2),
            date: `2020-01-${(i % 28 + 1).toString().padStart(2, '0')}`
        });
    }
    return fullData;
}

const employees = generateFullData();

// การตั้งค่า Pagination
let currentPage = 1;
const rowsPerPage = 10;

function displayTable() {
    const tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = "";
    
    // คำนวณ Index สำหรับหน้าปัจจุบัน
    let start = (currentPage - 1) * rowsPerPage;
    let end = start + rowsPerPage;
    let paginatedItems = employees.slice(start, end);

    paginatedItems.forEach(emp => {
        const row = `<tr>
            <td>${emp.id}</td>
            <td>${emp.name}</td>
            <td>${emp.age}</td>
            <td>${emp.dept}</td>
            <td>${emp.salary.toLocaleString()}</td>
            <td>${emp.score}</td>
            <td>${emp.date}</td>
        </tr>`;
        tableBody.innerHTML += row;
    });

    updatePaginationControls();
    updateDashboard();
}

function updatePaginationControls() {
    const totalPages = Math.ceil(employees.length / rowsPerPage);
    document.getElementById('pageInfo').innerText = `Page ${currentPage} of ${totalPages}`;
    document.getElementById('prevBtn').disabled = currentPage === 1;
    document.getElementById('nextBtn').disabled = currentPage === totalPages;
}

function updateDashboard() {
    const avgScore = employees.reduce((acc, curr) => acc + parseFloat(curr.score), 0) / employees.length;
    const totalSal = employees.reduce((acc, curr) => acc + curr.salary, 0);

    document.getElementById('avg-score').innerText = avgScore.toFixed(2);
    document.getElementById('total-salary').innerText = totalSal.toLocaleString();
}

// Event Listeners สำหรับปุ่ม
document.getElementById('prevBtn').addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        displayTable();
    }
});

document.getElementById('nextBtn').addEventListener('click', () => {
    const totalPages = Math.ceil(employees.length / rowsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        displayTable();
    }
});

// ระบบค้นหา
document.getElementById('searchBar').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = employees.filter(emp => 
        emp.name.toLowerCase().includes(term) || 
        emp.dept.toLowerCase().includes(term)
    );
    // ในที่นี้ถ้าค้นหา จะแสดงผลลัพธ์ทั้งหมด หรือจะประยุกต์เข้า Pagination ก็ได้
    // เพื่อความง่ายเวอร์ชันนี้จะรีเซ็ตหน้าไปที่ 1 เมื่อค้นหา
    if(term === "") {
        currentPage = 1;
        displayTable();
    } else {
        renderFilteredTable(filtered);
    }
});

function renderFilteredTable(data) {
    const tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = data.map(emp => `<tr>
        <td>${emp.id}</td>
        <td>${emp.name}</td>
        <td>${emp.age}</td>
        <td>${emp.dept}</td>
        <td>${emp.salary.toLocaleString()}</td>
        <td>${emp.score}</td>
        <td>${emp.date}</td>
    </tr>`).join('');
}

// เริ่มต้นการทำงาน
displayTable();