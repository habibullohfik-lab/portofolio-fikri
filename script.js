const menuToggle=document.getElementById('menuToggle');
const navMenu=document.getElementById('navMenu');
menuToggle.addEventListener('click',()=>navMenu.classList.toggle('open'));
navMenu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>navMenu.classList.remove('open')));

const roles=['Programmer','Web Developer','Cooking Enthusiast','Creative Learner'];
let roleIndex=0;
const roleText=document.getElementById('roleText');
setInterval(()=>{
  roleIndex=(roleIndex+1)%roles.length;
  roleText.classList.add('changing');
  setTimeout(()=>{roleText.textContent=roles[roleIndex];roleText.classList.remove('changing')},220);
},2500);

const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
document.getElementById('year').textContent=new Date().getFullYear();


// Perbesar foto proyek dan foto masakan saat diklik
const imageLightbox=document.createElement('div');
imageLightbox.className='image-lightbox';
imageLightbox.setAttribute('aria-hidden','true');
imageLightbox.innerHTML='<button type="button" aria-label="Tutup gambar">×</button><img src="" alt="Pratinjau foto">';
document.body.appendChild(imageLightbox);
const previewImage=imageLightbox.querySelector('img');
function closeImagePreview(){imageLightbox.classList.remove('active');imageLightbox.setAttribute('aria-hidden','true');previewImage.src='';}
document.querySelectorAll('.project-image img, .cooking-item img').forEach(img=>{
  img.addEventListener('click',()=>{previewImage.src=img.src;previewImage.alt=img.alt;imageLightbox.classList.add('active');imageLightbox.setAttribute('aria-hidden','false');});
});
imageLightbox.querySelector('button').addEventListener('click',closeImagePreview);
imageLightbox.addEventListener('click',event=>{if(event.target===imageLightbox)closeImagePreview();});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeImagePreview();});
