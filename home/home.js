/** The home page's only behaviour: the starter prompt and its copy buttons. */

// Name the guide next to this page, so a fork or custom domain hands out its own address.
const guide = new URL('llms.txt', document.baseURI).href;

for (const box of document.querySelectorAll('.prompt')) {
  const prompt = box.querySelector('[data-prompt]');
  const status = box.nextElementSibling;
  prompt.textContent = `Read ${guide} and follow it to build me a comic.`;

  const report = (message) => {
    status.textContent = message;
    status.classList.add('done');
  };

  box.querySelector('[data-copy]').addEventListener('click', () => {
    navigator.clipboard.writeText(prompt.textContent).then(
      () => report('Copied. Now paste it into your AI agent.'),
      () => {
        // No clipboard access (an insecure context, or permission refused): select it instead.
        window.getSelection()?.selectAllChildren(prompt);
        report('Press Ctrl+C or ⌘C to copy the selected prompt.');
      }
    );
  });
}
