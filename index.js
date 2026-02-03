const colors = ['Red', 'Green', 'Blue', 'Yellow', 'Purple', 'Orange']
const btn = document.getElementById('btn')

btn.addEventListener('click', function() {
    const randomColor = getRandomColor()
    document.body.style.background = colors[randomColor]
    document.getElementById('yourColor').innerHTML = colors[randomColor]
    // console.log(randomColor)
})

function getRandomColor() {
    return Math.floor(Math.random() * colors.length)
}