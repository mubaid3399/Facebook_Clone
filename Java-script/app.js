document.addEventListener('DOMContentLoaded', () => {
    const likeButtons = document.querySelectorAll('.like-btn');
  
    likeButtons.forEach(button => {
      button.addEventListener('click', () => {
        const icon = button.querySelector('i');
        const text = button.querySelector('p');
  
        if (icon.classList.contains('text-muted')) {
          icon.classList.remove('text-muted');
          icon.classList.add('text-primary');
          text.textContent = 'Liked';
          
          text.classList.add('text-primary');
        } else {
          icon.classList.remove('text-primary');
          icon.classList.add('text-muted');
          text.textContent = 'Like';
          text.classList.remove('text-primary');
        }
      });
    });
  });
  