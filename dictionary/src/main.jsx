import './index.css';
import { TermList } from './TermList.jsx';
import { createRoot } from 'react-dom/client';

const descriptionList = document.getElementById('description-list');

const reactRoot = createRoot(descriptionList);

function syncTermList() {
  saveTerms();
  reactRoot.render(<TermList terms={terms} onDelete={deleteTerm} />);
}

function addTerm(title, description) {
  terms.push({ 
    id: Date.now(),
    title,
    description
  });
  terms.sort((a, b) => a.title < b.title ? -1 : 1);
  syncTermList();
}

function deleteTerm(id) {
  terms = terms.filter(term => term.id !== id);
  syncTermList();
}

function saveTerms() {
  localStorage.setItem('terms', JSON.stringify(terms));
}

function loadTerms() {
  const savedTerms = localStorage.getItem('terms');

  if (!savedTerms) {
    return [];
  }

  return JSON.parse(savedTerms);
}

let terms = loadTerms();

syncTermList();

const form = document.getElementById('add-description');

form.addEventListener('submit', (event) => {
  // Отменяем поведение по умолчанию
  event.preventDefault();

  // Получаем значения полей формы
  const title = form.elements['title'].value;
  const description = form.elements['description'].value;

  // Сбрасываем форму
  form.reset();

  addTerm(title, description);
});
