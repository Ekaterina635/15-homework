// 1. 
const changeTextBtn = document.getElementById("changeTextBtn");
changeTextBtn.addEventListener("click", function () {
    this.textContent = "Текст изменён!";
});

// 2. 
const hoverBox = document.getElementById("hoverBox");
hoverBox.addEventListener("mouseover", function () {
    this.style.width = "200px";
    this.style.height = "150px";
});
hoverBox.addEventListener("mouseout", function () {
    this.style.width = "150px";
    this.style.height = "100px";
});

// 3.
const myInput = document.getElementById("myInput");
myInput.addEventListener("keyup", function (event) {
    console.log("Отпущена клавиша:", event.key);
});

// 4.
const myForm = document.getElementById("myForm");
myForm.addEventListener("submit", function (event) {
    event.preventDefault(); 
    alert("Форма успешно отправлена!");
});

// 5. 
document.getElementById('themeToggleBtn').addEventListener('click', function() {
    const currentTheme = document.body.className;
    if (currentTheme === 'light-theme') {
        document.body.className = 'dark-theme';
    } else {
        document.body.className = 'light-theme';
    }
});