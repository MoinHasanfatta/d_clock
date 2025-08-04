const now = new Date()
console.log(now)
console.log(now.getFullYear())
console.log(now.getMonth())
console.log(now.getTime())
console.log(now.getHours())
console.log(now.getMinutes())
console.log(now.getSeconds())

function updateClock(){
    const now = new Date()
    let hours = now.getHours()
    let minutes = now.getMinutes()
    let seconds = now.getSeconds()
    hours = hours < 10 ? "0" + hours : hours
    minutes = minutes < 10 ? "0" + minutes : minutes
    hours = hours < 10 ? "0" + hours : hours
    seconds = seconds < 10 ? "0" + seconds : seconds
    const timeNow = `${hours} : ${minutes} : ${seconds}`
    document.getElementById('time').textContent =  timeNow

}
setInterval(updateClock,1000)
updateClock()
