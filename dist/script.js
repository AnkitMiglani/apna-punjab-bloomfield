document.querySelector('.nav-toggle')?.addEventListener('click',()=>document.querySelector('.links').classList.toggle('open'));
document.querySelectorAll('.links a').forEach(link=>link.addEventListener('click',()=>document.querySelector('.links').classList.remove('open')));
