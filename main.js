
// Main JS for interactivity and AOS init.
// Toggle mobile nav
document.addEventListener('DOMContentLoaded', function(){
  AOS.init({duration:700, once: true});
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  if(toggle){
    toggle.addEventListener('click', ()=> links.classList.toggle('open'));
  }

  // Simple placeholder for contact form submission (no backend)
  const form = document.querySelector('.contact-form');
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      alert('Thank you! Message submitted (placeholder). Please email for actual contact.');
      form.reset();
    });
  }
});
