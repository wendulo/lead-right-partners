
// main.js - small helpers
document.addEventListener('DOMContentLoaded', function(){
  AOS.init({ once: true, duration: 700 });
  // Simple contact form feedback
  var form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(){
      alert('Your browser will open an email client to send this message. Replace mailto in the form action with your own backend if you need server handling.');
    });
  }
});
