function validate(value) {
  return /^[1-4]$/.test(value) ? Number(value) : null;
}

function checkSeats(size) {
  return size <= 3;
}

const input = document.querySelector('#size');
const result = document.querySelector('output');

function clearResult() {
  result.textContent = '';
  delete result.dataset.state;
}

input.addEventListener('input', clearResult);

function showResult(size) {
  const available = size !== null && checkSeats(size);
  result.dataset.state = available ? 'success' : 'error';
  result.textContent = size === null ? 'Enter 1 to 4'
    : available ? 'Available' : 'Not enough seats';
}

document.querySelector('form').addEventListener('submit', event => {
  event.preventDefault();
  showResult(validate(input.value));
});

clearResult();
document.querySelector('button').disabled = false;
