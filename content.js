const fontUrl = chrome.runtime.getURL("fonts/Neuton-Regular.ttf");

const style = document.createElement("style");
style.textContent = `
    @font-face {
    font-family: 'Neuton';
    src: url('${fontUrl}') format('woff2');
  }

  body {
    font-family: 'Neuton';
    font-size: 1.3rem;
  }
  `;

document.head.appendChild(style);
