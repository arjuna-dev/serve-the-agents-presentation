document.addEventListener('DOMContentLoaded', () => {
  // Initialize Reveal.js
  Reveal.initialize({
    hash: true,
    margin: 0.1,
    minScale: 0.2,
    maxScale: 2.0,
    plugins: [ RevealMarkdown, RevealHighlight, RevealNotes ],
    // Custom transitions
    transition: 'slide', // none/fade/slide/convex/concave/zoom
    transitionSpeed: 'fast',
    backgroundTransition: 'fade',
    // Parallax background
    parallaxBackgroundImage: '', // Add a subtle image if needed
    parallaxBackgroundSize: '',
    // fragments: true
  });

  // Custom logic for the presentation
  Reveal.on('fragmentshown', event => {
    // Check if it's the PhD reveal
    if (event.fragment.id === 'phd-reveal') {
      var scalar = 4;
      var skull = confetti.shapeFromText({ text: '💀', scalar });
      
      confetti({
        particleCount: 50,
        spread: 120,
        startVelocity: 45,
        origin: { y: 0.8 },
        shapes: [skull],
        scalar: scalar
      });
    }
  });
});
