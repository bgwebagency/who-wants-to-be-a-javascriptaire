const panel = document.querySelector('#panel')
const button = document.querySelector('#save')

panel.addEventListener('click', () => console.log('bubble'))
button.addEventListener('click', () => console.log('button'))
panel.addEventListener('click', () => console.log('capture'), true)
