// Данные таблицы
const tableData = [
    { barcode: "xxxxxxxxx", msgtext: "Текст",  status: "Согласован", date: "2024-01-15" },
    { barcode: "xxxxxxxxx", msgtext: "Текст1",  status: "Согласован", date: "2024-01-15" },
    { barcode: "xxxxxxxxx", msgtext: "Текст2",  status: "Согласован", date: "2024-01-15" },
    { barcode: "xxxxxxxxx", msgtext: "Текст3",  status: "Согласован", date: "2024-01-15" },
    { barcode: "xxxxxxxxx", msgtext: "Текст4",  status: "Согласован", date: "2024-01-15" },
    { barcode: "xxxxxxxxx", msgtext: "Текст5",  status: "Согласован", date: "2024-01-15" },
    { barcode: "xxxxxxxxx", msgtext: "Текст6",  status: "Согласован", date: "2024-01-15" },
    { barcode: "xxxxxxxxx", msgtext: "Текст7",  status: "Согласован", date: "2024-01-15" },
    { barcode: "xxxxxxxxx", msgtext: "Текст8",  status: "Согласован", date: "2024-01-15" },
    { barcode: "xxxxxxxxx", msgtext: "Текст9",  status: "Согласован", date: "2024-01-15" },
    { barcode: "xxxxxxxxx", msgtext: "Текст10",  status: "Согласован", date: "2024-01-15" },
    { barcode: "xxxxxxxxx", msgtext: "Текст11",  status: "Согласован", date: "2024-01-15" },
    { barcode: "xxxxxxxxx", msgtext: "Текст12",  status: "Согласован", date: "2024-01-15" },
    { barcode: "xxxxxxxxx", msgtext: "Текст13",  status: "Согласован", date: "2024-01-15" },
    { barcode: "xxxxxxxxx", msgtext: "Текст14",  status: "Согласован", date: "2024-01-15" },
    { barcode: "xxxxxxxxx", msgtext: "Текст15",  status: "Согласован", date: "2024-01-15" },
    { barcode: "xxxxxxxxx", msgtext: "Текст16",  status: "Согласован", date: "2024-01-15" },
    { barcode: "xxxxxxxxx", msgtext: "Текст17",  status: "Согласован", date: "2024-01-15" },
    { barcode: "yxxxxxxxx", msgtext: "Текст17",  status: "Согласован", date: "2024-01-15" }
];

// Загружает и заполняет таблицу из переменной
function loadTable() {
    const tbody = document.querySelector('#DocList tbody');
    tbody.innerHTML = '';

    tableData.forEach((item, index) => {
        tbody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.barcode}</td>
                <td>${item.msgtext}</td>
                <td>${item.status}</td>
                <td>${item.date}</td>
                <td></td><td></td><td></td><td></td><td></td>
            <td></td><td></td><td></td><td></td><td></td>
            <td></td><td></td><td></td><td></td><td></td>
            <td></td><td></td><td></td><td></td><td></td>
            <td></td>
            </tr>
        `;
    });
    showNoDataMessage();
}

function showNoDataMessage() {
    const tbody = document.querySelector('#DocList tbody');
    const rows = tbody.querySelectorAll('tr');
    let hasVisibleRows = false;
    
    rows.forEach(row => {
        if (row.style.display !== 'none') {
            hasVisibleRows = true;
        }
    });
    
    if (!hasVisibleRows) {
        tbody.innerHTML = `
        <tr>
            <td colspan="27" class="message">
                Документы не найдены
            </td>
        </tr>
    `;
    }
}

// Вызываем при загрузке страницы
//loadTable();

// Включаем сортировку при клике на заголовок
function enableTableSorting() {
    const headers = document.querySelectorAll('#DocList th');
    
    headers.forEach((header, index) => {
        
        header.style.cursor = 'pointer';
        header.addEventListener('click', () => {
            sortTable(index);
        });
    });
}

// Функция сортировки
function sortTable(columnIndex) {
    const tbody = document.querySelector('#DocList tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    
    rows.sort((rowA, rowB) => {
        const textA = rowA.cells[columnIndex].textContent.trim();
        const textB = rowB.cells[columnIndex].textContent.trim();
        if (columnIndex === 0) {
            const numA = parseInt(textA) || 0;
            const numB = parseInt(textB) || 0;
            return numA - numB;
        }
        if (columnIndex === 3) {
            const dateA = new Date(textA).getTime();
            const dateB = new Date(textB).getTime();
            return dateA - dateB;
        }
 
        return textA.localeCompare(textB, 'ru');
    });
    
    tbody.innerHTML = '';
    rows.forEach(row => tbody.appendChild(row));
    showNoDataMessage();
}

// Вызываем после загрузки данных
document.addEventListener('DOMContentLoaded', function() {
    loadTable();
    enableTableSorting();
});

// Поиск
const searchInput = document.getElementById('searchInput');
const tableBody = document.querySelector('#DocList tbody');

function performSearch() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const rows = tableBody.querySelectorAll('tr');
    let hasVisibleRows = false;
    
    rows.forEach(row => {
        const barcodeCell = row.querySelector('td:nth-child(2)');
        const barcodeText = barcodeCell ? barcodeCell.textContent.toLowerCase() : '';
        
        if (barcodeText.includes(searchTerm)) {
            row.style.display = '';
            hasVisibleRows = true;
        } else {
            row.style.display = 'none';
        }
    });
    
    if (!hasVisibleRows && searchTerm !== '') {
        tableBody.innerHTML = `
        <tr>
            <td colspan="27" class="message">
                Документы не найдены
            </td>
        </tr>
    `;
    } else if (searchTerm === '') {
        loadTable();
    }
}

// Поиск при изменении текста
searchInput.addEventListener('input', performSearch);

// Также поиск по Enter
searchInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        performSearch();
    }
});