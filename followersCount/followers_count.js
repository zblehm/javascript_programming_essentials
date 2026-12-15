let count = 0;

function displayCount(){
    document.getElementById('countDisplay').innerHTML=count;
}

function increaseCount(){
    count++;
    displayCount()
    checkCountValue();
}

function checkCountValue() {
    if (count === 10) {
        alert("Your Instagram post gained 10 followers!");
    } else if (count === 20) {
        alert("Your Instagram account gained 20 followers!");
    }
}

function resetCount() {
    count = 0;
    displayCount();
    resetAlert();
}

function resetAlert(){
    alert("Your Instagram followers have been reset to 0.");
}


