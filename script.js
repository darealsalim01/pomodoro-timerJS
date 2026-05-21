
const start = document.getElementById("start");
const stop = document.getElementById("stop");
const reset = document.getElementById("reset");
const timer = document.getElementById("timer");

let timeLeft = 1500;
let interval; 

const timeupdate = () => {
    
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;

    timer.innerHTML = `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2,"0")}`;


};

const startTimer = () => {
    interval = setInterval(() => {
        timeLeft--;
        timeupdate();

        if(timeLeft === 0){
            clearInterval(interval);
            alert(`Time's up!`);
            updatetimer();
        }
    },1000)

};

const stopTimer = () => clearInterval(interval);

const resetTimer = () => {
    clearInterval(interval);
    timeLeft = 1500;
    timeupdate();

}

start.addEventListener("click", startTimer);

stop.addEventListener("click", stopTimer);

reset.addEventListener("click", resetTimer);
