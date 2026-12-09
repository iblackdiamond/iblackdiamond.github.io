(function () {
  'use strict';
  // The disabled action is intentional. There is no public verified complete
  // PS4 14.04 browser exploit chain bundled with this GitHub Pages project.
  var startButton = document.getElementById('start');
  if (startButton) {
    startButton.disabled = true;
    startButton.setAttribute('aria-disabled', 'true');
  }
  var clock = document.getElementById('clock');
  if (clock) clock.textContent = 'TARGET FW 14.04';
}());
