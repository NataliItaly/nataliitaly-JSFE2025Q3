let hintAllowed = false;

export function isHintAllowed(): boolean {
  return hintAllowed;
}

export function setHintAllowed(value: boolean): void {
  hintAllowed = value;
}

export function toggleHintAllowed(): boolean {
  hintAllowed = !hintAllowed;
  return hintAllowed;
}

let hint = false;

export function isHint(): boolean {
  return hint;
}

export function setHint(value: boolean): void {
  hint = value;
}

export function toggleHint(): boolean {
  hint = !hint;
  return hint;
}



/**
 *
  let isHintAllowed = false;
  hintToggle.addEventListener('click', function() {
    isHintAllowed = !isHintAllowed;
    isHint = false;
    hintText.classList.remove('game__hint-text_visible');
    hintBtn.disabled = !isHintAllowed;
    hintBtn.textContent = isHintAllowed ? 'Get a Hint' : 'Hide';
    hintToggle.textContent = isHintAllowed ? '⊘' : '✔';
  });

  let isHint = false;
  hintBtn.addEventListener('click', function() {
    if (isHintAllowed) {
      hintText.classList.toggle('game__hint-text_visible');
      hintBtn.textContent = isHint ? 'Get a Hint' : 'Hide';
      isHint = !isHint;
    }
  });
 */