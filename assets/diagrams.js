const diagrams = document.querySelectorAll('#note-body pre > code.language-mermaid');

if (diagrams.length > 0) {
  try {
    const { default: mermaid } = await import('https://cdn.jsdelivr.net/npm/mermaid@12/dist/mermaid.esm.min.mjs');
    mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: 'neutral' });

    for (const [index, code] of diagrams.entries()) {
      try {
        const { svg } = await mermaid.render('note-diagram-' + index, code.textContent);
        const figure = document.createElement('figure');
        figure.className = 'note-diagram';
        figure.innerHTML = svg;
        code.parentElement.replaceWith(figure);
      } catch (error) {
        console.warn('Could not render Mermaid diagram', error);
      }
    }
  } catch (error) {
    console.warn('Could not load Mermaid', error);
  }
}
