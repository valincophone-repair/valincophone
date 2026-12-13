/* A completed grid is recognized from correct letters, never from fullness alone.
   Keep the existing save format and keys: restored games show a quiet result. */
let gridWasComplete = [...cells].every(([key, cell]) => values[key] === cell.answer);
let keyboardWasHidden = $('keypad').hidden;
let gridCelebrationTimer;
function refreshGridCompletion(animate = true) {
  const complete = [...cells].every(([key, cell]) => values[key] === cell.answer);
  const panel = $('grid-completion');
  const viewport = $('viewport');
  document.querySelector('.app').classList.toggle('puzzle-complete', complete);
  panel.hidden = !complete;
  if (complete) {
    const allRevealed = revealed.size === cells.size;
    const title = allRevealed ? 'La grille est dévoilée' : 'Bravo, grille terminée !';
    const detail = allRevealed
      ? 'Les réponses sont affichées. Une autre grille pour continuer à jouer ?'
      : 'Tous les mots sont corrects. Une autre grille pour prolonger la pause ?';
    if ($('grid-completion-title').textContent !== title) $('grid-completion-title').textContent = title;
    if ($('grid-completion-text').textContent !== detail) $('grid-completion-text').textContent = detail;
    if (!gridWasComplete) keyboardWasHidden = $('keypad').hidden;
    $('keypad').hidden = true;
    $('keyboard-toggle').disabled = true;
    $('keyboard-toggle').setAttribute('aria-expanded', 'false');
    if (!gridWasComplete && animate && !allRevealed) {
      viewport.classList.add('grid-celebrate');
      clearTimeout(gridCelebrationTimer);
      gridCelebrationTimer = setTimeout(() => viewport.classList.remove('grid-celebrate'), 2900);
    }
  } else {
    clearTimeout(gridCelebrationTimer);
    viewport.classList.remove('grid-celebrate');
    if (gridWasComplete) $('keypad').hidden = keyboardWasHidden;
    $('keyboard-toggle').disabled = false;
    $('keyboard-toggle').setAttribute('aria-expanded', String(!$('keypad').hidden));
    $('grid-completion-title').textContent = '';
    $('grid-completion-text').textContent = '';
  }
  gridWasComplete = complete;
}
refreshGridCompletion(false);
