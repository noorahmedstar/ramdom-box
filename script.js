var main = document.querySelector('main')
var btn = document.querySelector('button')




btn.addEventListener('click', () => {

    let arr =['helooooo','by4eeeeeee','hiiiiiii','lollllll','golla']
    

    var a = Math.floor(Math.random() * arr.length)
    var r = Math.floor(Math.random() * 256)
    var b = Math.floor(Math.random() * 256)
    var g = Math.floor(Math.random() * 256)

    var x = Math.floor(Math.random() * 100)
    var y = Math.floor(Math.random() * 100)
    var scl = Math.floor(Math.random() * 10)
    var d = Math.floor(Math.random() * 360)
    var div = document.createElement('div')
    div.style.color = `rgb(${r},${b},${g})`
    main.style.backgroundColor =`rgb(${r},${b},${g})`

    div.style.left = x + '%'
    div.style.top = y + '%'
    div.style.scale = scl
    div.style.rotate= `${d}deg`
    div.innerHTML=arr[a]
    main.appendChild(div)
    console.log(div)



})