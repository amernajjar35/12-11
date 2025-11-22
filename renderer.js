const addBtn = document.getElementById('addBtn');
const modal = document.getElementById('modal');
const saveBtn = document.getElementById('save');
const cancelBtn = document.getElementById('cancel');
const tbody = document.querySelector('#membersTable tbody');

let members = [];

function daysBetween(a, b) {
  const diff = Math.ceil((b - a) / (1000*60*60*24));
  return diff;
}

function refreshTable() {
  tbody.innerHTML = '';
  const today = new Date();
  members.forEach(m => {
    const tr = document.createElement('tr');
    const start = new Date(m.startDate);
    const end = new Date(start);
    end.setDate(end.getDate() + Number(m.duration));
    const remaining = daysBetween(today, end);
    let cls = '';
    if (remaining <= 0) cls = 'red';
    else if (remaining <= 7) cls = 'orange';
    else cls = 'green';

    tr.innerHTML = `
      <td>${m.name}</td>
      <td>${new Date(m.startDate).toLocaleDateString()}</td>
      <td>${m.duration}</td>
      <td class="${cls}">${remaining}</td>
      <td>${m.amount}</td>
    `;
    tbody.appendChild(tr);
  });
}

async function load() {
  try {
    members = await window.elegant.loadMembers();
    if (!Array.isArray(members)) members = [];
  } catch (e) {
    members = [];
  }
  refreshTable();
}

addBtn.addEventListener('click', () => {
  document.getElementById('name').value = '';
  document.getElementById('duration').value = 30;
  document.getElementById('amount').value = 0;
  modal.classList.remove('hidden');
});

cancelBtn.addEventListener('click', () => {
  modal.classList.add('hidden');
});

saveBtn.addEventListener('click', async () => {
  const name = document.getElementById('name').value.trim();
  const duration = Number(document.getElementById('duration').value);
  const amount = Number(document.getElementById('amount').value);
  if (!name) { alert('الرجاء إدخال اسم'); return; }
  const member = { name, duration, amount, startDate: (new Date()).toISOString() };
  members.push(member);
  await window.elegant.saveMembers(members);
  modal.classList.add('hidden');
  refreshTable();
});

// Refresh remaining days daily even if app wasn't open - calculation is date-based on saved startDate
load();
setInterval(refreshTable, 60*1000);
