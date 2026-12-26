const delButton = document.querySelector("#deleteButton")
const dialogeEL = document.querySelector("dialog")

delButton.addEventListener("click", () => {
    dialogeEL.showModal();
})

dialogeEL.addEventListener("close", () => {
    document.querySelector("span").textContent = dialogeEL.returnValue;
})