const lightbox= document.getElementsByld('lightbox');
const imagenAmpliada= document.getElementByld('imagen-ampliada')
const caption= document.getElementByld('caption')
const cerrar= document.getElementByld('cerrar')
const imagenes =document.getElementByld('.galeria img')

imagenes.forEach(img =>{
	img.addEventListener('click',0 =>{
		lightbox.style.display ='block';
		imagenAmpliada.src = img.src;
		caption.textContent = img.alt;
});
});

cerrar.addEventListener(´click´,0 =>{
	lightbox.style.display=´none´;
})