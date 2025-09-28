// src/utils/formValidators.js

export const handleNameInput = (e) => {
  const allowedChars = /^[A-Za-z'\-\s]$/;
  const controlKeys = ['Backspace', 'ArrowLeft', 'ArrowRight', 'Tab', 'Delete'];

  if (!allowedChars.test(e.key) && !controlKeys.includes(e.key)) {
    e.preventDefault();
  }

  const input = e.target;
  const value = input.value;
  const cursorPos = input.selectionStart;

  if (e.key === ' ' && (
    cursorPos === 0 || value[cursorPos - 1] === ' '
  )) {
    e.preventDefault();
  }
};


export const handleEmailInput = (e) => {
  const allowedKeys = /^[a-zA-Z0-9@._+\-]$/; 
  const controlKeys = ['Backspace', 'ArrowLeft', 'ArrowRight', 'Delete', 'Tab'];

  if (!allowedKeys.test(e.key) && !controlKeys.includes(e.key)) {
    e.preventDefault();
  }
};