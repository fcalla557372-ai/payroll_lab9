//table
const tbody = document.getElementById('payrollTbody');

//insert form elements
const empName = document.getElementById('empName');
const hours = document.getElementById('hours');
const rate = document.getElementById('rate');
const tax = document.getElementById('tax');
const otherDed = document.getElementById('otherDed');

//buttons
const submitBtn = document.querySelector('#submitBtn');
const clearBtn = document.querySelector('#resetBtn');
const clearAllBtn = document.querySelector('#clearAllBtn');

//cards
const sumEmployees = document.getElementById('sumEmployees');
const sumGross = document.getElementById('sumGross');
const sumTaxDed = document.getElementById('sumTaxDed');
const sumNetPay = document.getElementById('sumNetPay');

submitBtn.addEventListener('click', function (e) {
    e.preventDefault(e);


    if (empName.value === '' || hours.value === '' || rate.value === '') {return;}

    let gross = parseFloat(hours.value) * parseFloat(rate.value);
    let taxDed = gross * (parseFloat(tax.value) / 100);
    let netPay = gross - taxDed - parseFloat(otherDed.value);

    var table = tbody;
    var row = table.insertRow(-1);
    var cell0 = row.insertCell(0);
    cell0.innerHTML = table.rows.length;
    var cell1 = row.insertCell(1);
    cell1.innerHTML = empName.value;
    var cell2 = row.insertCell(2);
    cell2.innerHTML = hours.value;
    var cell3 = row.insertCell(3);
    cell3.innerHTML = "₱" + rate.value;
    var cell4 = row.insertCell(4);
    cell4.innerHTML = "₱" + gross.toFixed(2);
    var cell5 = row.insertCell(5);
    cell5.innerHTML = "₱" + taxDed.toFixed(2);
    var cell6 = row.insertCell(6);
    cell6.innerHTML = "₱" + (otherDed.value === '' ? '0.00' : otherDed.value);
    var cell7 = row.insertCell(7);
    cell7.innerHTML = "₱" + netPay.toFixed(2);
    var cell8 = row.insertCell(8);
    cell8.innerHTML = `<button class="secondary" style="margin-right:7px;" onclick="editRow(this)">Edit</button>` + `<button class="danger" onclick="deleteRow(this)">Delete</button>`;

    clearBtn.click();
    updateSummary();
})

clearBtn.addEventListener('click', function (e) {
    empName.value = '';
    hours.value = '';
    rate.value = '';
    tax.value = 10;
    otherDed.value = 0;
})

clearAllBtn.addEventListener('click', function (e) {
    const decision = confirm("Are you sure you want to clear all?");
    if (decision!==true){return;}
    tbody.innerHTML = '';
    updateSummary();
})

deleteRow = (btn) => {
    const decision = confirm("Are you sure you want to delete?");
    if (decision!==true){return;}

    let row = btn.parentNode.parentNode;
    row.parentNode.removeChild(row);
    updateSummary();
}

editRow = (btn) => {
    let row = btn.parentNode.parentNode;
    empName.value = row.cells[1].innerHTML;
    hours.value = row.cells[2].innerHTML;
    rate.value = row.cells[3].innerHTML.replace('₱', '');
    tax.value = (parseFloat(row.cells[5].innerHTML.replace('₱', '')) / parseFloat(row.cells[4].innerHTML.replace('₱', ''))) * 100;
    otherDed.value = row.cells[6].innerHTML.replace('₱', '');
    deleteRow(btn);
}

function updateSummary() {

    let totalEmployees = tbody.rows.length;
    let totalGross = 0;
    let totalTaxDed = 0;
    let totalOtherDed = 0;
    let totalNetPay = 0;

    for (let i = 0; i < tbody.rows.length; i++) {
        let row = tbody.rows[i];
        totalGross += parseFloat(row.cells[4].innerHTML.replace('₱', ''));
        totalTaxDed += parseFloat(row.cells[5].innerHTML.replace('₱', ''));
        totalOtherDed = parseFloat(row.cells[6].innerHTML.replace('₱', ''));
        totalNetPay += parseFloat(row.cells[7].innerHTML.replace('₱', ''));
    }
    let totalDeductions = totalTaxDed + totalOtherDed;

    sumEmployees.innerHTML = totalEmployees;
    sumGross.innerHTML = `₱${totalGross.toFixed(2)}`;
    sumDed.innerHTML = `₱${totalDeductions.toFixed(2)}`;
    sumNet.innerHTML = `₱${totalNetPay.toFixed(2)}`;
}