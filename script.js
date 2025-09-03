const arrowup = document.querySelector('.up');
const arrowdown = document.querySelector('.down');
const contactup = document.querySelector('.pull');
const contactdown = document.querySelector('.push');

const openIcon = document.querySelector('.open')
const closeIcon = document.querySelector('.close')

const heroCOntainer = document.querySelector('.hero-container')

const features = document.querySelector('.eat')
const company = document.querySelector('.com')

const bodyElement = document.querySelector('.element')


arrowup.addEventListener('click',(e)=>{
    e.stopPropagation()
    arrowup.classList.remove('active');
    arrowdown.classList.remove('inactive')
    features.classList.remove('show')
})
arrowdown.addEventListener('click',(e)=>{
    e.stopPropagation()
    arrowup.classList.add('active');
    arrowdown.classList.add('inactive')
    features.classList.add('show')
})
contactup.addEventListener('click',(e)=>{
    e.stopPropagation()
    contactup.classList.remove('show');
    contactdown.classList.remove('eliminate')
    company.classList.remove('show')
})
contactdown.addEventListener('click',(e)=>{
    e.stopPropagation()
    contactup.classList.add('show');
    contactdown.classList.add('eliminate')
    company.classList.add('show')
})

closeIcon.addEventListener('click',(e)=>{
    e.stopPropagation();
    closeIcon.classList.remove('active')
    openIcon.classList.remove('inactive')
    heroCOntainer.classList.remove('slide')
    bodyElement.classList.remove('dark')
} )
openIcon.addEventListener('click',(e)=>{
    e.stopPropagation();
    closeIcon.classList.add('active')
    openIcon.classList.add('inactive')
    heroCOntainer.classList.add('slide')
    bodyElement.classList.add('dark')
    
} )

document.addEventListener('click',()=>{
    heroCOntainer.classList.remove('slide')
    closeIcon.classList.remove('active')
    openIcon.classList.remove('inactive')
    bodyElement.classList.remove('dark')
    features.classList.remove('show')
    company.classList.remove('show')
    arrowup.classList.remove('active');
    arrowdown.classList.remove('inactive');
    contactup.classList.remove('show');
    contactdown.classList.remove('eliminate')

});

