let myLeads = []
const inputel = document.querySelector("#input-el")
const inputbtn = document.querySelector("#input-btn")
const ulel = document.querySelector("#ul-el")
const deletebtn = document.querySelector("#delete")
const savetab = document.querySelector("#save-tab")
const leadsfromlocalstorage = JSON.parse(localStorage.getItem("myLeads"))
if (leadsfromlocalstorage) {
    myLeads = leadsfromlocalstorage
    render(myLeads)
}
function render(leads) {
    let listitems = ""
    //listitems = "<li><a href='"+inputel.value+"' target='_blank'>" + inputel.value + "</a></li>" // another way of doing it
    for (let i = 0; i < leads.length; i++) {
        listitems += `
    <li>
    <a id="anchor" href='${leads[i]}' target='_blank'>${leads[i]}</a>
    </li>`
    }
    ulel.innerHTML = listitems
}
inputbtn.addEventListener("click", function () {
    myLeads.push(inputel.value)
    inputel.value = ""
    localStorage.setItem("myLeads", JSON.stringify(myLeads))
    render(myLeads)
})
savetab.addEventListener("click", function () {
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
        myLeads.push(tabs[0].url)
        localStorage.setItem("myLeads", JSON.stringify(myLeads))
        render(myLeads)
    })
})
deletebtn.addEventListener("click", function () {
    localStorage.clear()
    myLeads = []
    render(myLeads)
})