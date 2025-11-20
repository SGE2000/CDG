// GastoApp - app.js
// Guarda movimientos en localStorage, muestra resumen, tabla y gráfico


const DEFAULT_KEY = 'gastoapp_movements_v1';


// Utils
const $ = sel => document.querySelector(sel);
const qs = sel => document.querySelectorAll(sel);


// Elementos
const btnAdd = $('#btn-add');
const modal = $('#modal');
const closeModal = $('#close-modal');
const form = $('#form-movement');
const cancel = $('#cancel');
const typeEl = $('#type');
const categoryEl = $('#category');
const amountEl = $('#amount');
const dateEl = $('#date');
const noteEl = $('#note');


const todayIncomeEl = $('#today-income');
const todayExpenseEl = $('#today-expense');
const todayBalanceEl = $('#today-balance');


const monthIncomeEl = $('#month-income');
const monthExpenseEl = $('#month-expense');
const monthBalanceEl = $('#month-balance');
const topCategoryEl = $('#top-category');


const historyTableBody = $('#history-table tbody');
const filterMonth = $('#filter-month');
const filterCategory = $('#filter-category');
const exportCsvBtn = $('#export-csv');


let movements = load();
let categoryChart;


// Iniciar
init();


function init(){
populateMonthFilter();
bind();
renderAll();
registerServiceWorkerPrompt();
}


function bind(){
btnAdd.addEventListener('click', ()=> openModal());
closeModal.addEventListener('click', closeModalFn);
if(!filterMonth.value) filterMonth.value = (new Date()).toISOString().slice(0,7);