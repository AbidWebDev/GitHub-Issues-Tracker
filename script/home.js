const createElement = (arr) => {
    const htmlEliment = arr.map((el) => `<span class="${el === "bug"
        ? "bg-[#FEECEC] text-[#EF4444] px-4 py-1 rounded-2xl" :
        el === "help wanted" ?
            "bg-[#FFF6D1] text-[#F59E0B] px-4 py-1 rounded-2xl" :
            "bg-[#BBF7D0] text-[#00A96E] px-2 py-1 rounded-2xl text-sm"}"> <i class="${el === "bug" ? "fa-solid fa-bug" : el === "help wanted" ? "fa-solid fa-life-ring" : "fa-solid fa-sun"}"></i> ${el}</span>`);
    return htmlEliment.join("");

}

const loadModal = (id) =>{
    const url = `https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`
    fetch(url)
    .then(res=>res.json())
    .then(data=>displayModal(data.data))
}

const showOnly = (id)=>{
    const allBtn = document.getElementById("all-btn")
    const openBtn = document.getElementById("open-btn")
    const closeBtn = document.getElementById("close-btn")
    allBtn.classList.remove("active")
    openBtn.classList.remove("active")
    closeBtn.classList.remove("active")

    const selected = document.getElementById(id)
    selected.classList.add("active")
}

const displayModal = (data)=>{
    const today = new Date();

    const correctDate = today.toLocaleDateString("en-GB");
    console.log(data);
    
    const modalMox = document.getElementById("modal-container")
    modalMox.innerHTML = `
         <div class="px-4 space-y-3">
            <h2 class="font-bold text-xl pl-2">${data.title}</h2>
            <div class="flex justify-start items-center space-x-5">
                <p>${data.status}</p>
                <li>${data.author}</li>
                <li>${correctDate}</li>
            </div>
            <div class="flex justify-start items-center space-x-3 pb-5">
                ${createElement(data.labels)}
             </div>
             <p class="sceond-color mb-5">${data.description}</p>

             <div class="grid grid-cols-2">
                <p class="sceond-color">
                    Assignee: <br>
                    <span class="font-bold text-[#1F2937]">${data.assignee ===" " ? "NO ASSIGNEE" : data.assignee }</span>
                </p>
                <p>
                    Priority: <br> <span class="text-[#FEECEC] bg-[#EF4444] px-3 py-1 rounded-2xl">${data.priority}</span>
                </p>
             </div>
        </div>
    
    
    `


    document.getElementById("my_modal").showModal()
}


const loadData = () => {
    fetch('https://phi-lab-server.vercel.app/api/v1/lab/issues')
        .then(res => res.json())
        .then(data => {
            const allIssues = data.data
            document.getElementById("total-count").innerText = allIssues.length
            displyALLissues(data.data)})
}

const displyALLissues = (alls) => {
    const allContainer = document.getElementById('all-container')
     allContainer.innerHTML = ''
    alls.forEach(all => {
       // console.log(all);
        const issuesDiv = document.createElement("div")
        issuesDiv.innerHTML = `
            
                    <div onclick="loadModal(${all.id})" class="space-y-4 py-5 shadow-[0_0_15px_rgba(0,0,0,0.08)] rounded-xl h-full border-t-5 border-${all.status === "open" ? "green-700" : "[#A855F6]"}">
                    
                        <div class=" flex justify-between items-center px-2">
                            <img src="${all.status === "open" ? "assets/Open-Status.png" : "assets/Closed- Status .png"}" alt="">
                            <p class="px-4 py-1  rounded-2xl ${all.priority === "high"
                ? "bg-[#FEECEC] text-[#EF4444]" :
                all.priority === "medium" ?
                    "bg-[#FFF6D1] text-[#F59E0B]" :
                    "bg-[#EEEFF2] text-[#9CA3AF]"}">${all.priority}</p>
                        </div>
                        <div class="">
                            <h2 class="font-bold text-lg pl-2">${all.title}</h2>
                            <p class="sceond-color line-clamp-2 pl-2">${all.description}
                            </p>
                        </div>
                        <div class="flex justify-start items-center space-x-3 pl-2 border-b-1 pb-10">
                           ${createElement(all.labels)}
                        </div>
                        <p class="sceond-color pl-2">${all.assignee ===" " ? "NO ASSIGNEE" : all.assignee }</p>
                        <p class="sceond-color pl-2">${all.createdAt}</p>
                    </div>
                
        `


        allContainer.append(issuesDiv)

    });
}


document.getElementById("close-btn").addEventListener("click", () => {
  
   fetch('https://phi-lab-server.vercel.app/api/v1/lab/issues')
        .then(res => res.json())
        .then(data =>{
            //  console.log(data.data)
            const closedIssues = data.data
            const filtterIssus = closedIssues.filter(issue=>issue.status == "closed")
            document.getElementById("total-count").innerText = filtterIssus.length
            displyALLissues(filtterIssus)
            })
 
})
document.getElementById("all-btn").addEventListener("click", () => {
    const isususall = 
   fetch('https://phi-lab-server.vercel.app/api/v1/lab/issues')
        .then(res => res.json())
        .then(data =>{
             console.log(data.data)
            const allIssus = data.data
            document.getElementById("total-count").innerText = allIssus.length
            displyALLissues(allIssus)
            })
 
})
document.getElementById("open-btn").addEventListener("click", () => {
  
   fetch('https://phi-lab-server.vercel.app/api/v1/lab/issues')
        .then(res => res.json())
        .then(data =>{
             console.log(data.data)
            const openIssues = data.data
            const filtterIssus = openIssues.filter(issue=>issue.status === "open")
            document.getElementById("total-count").innerText = filtterIssus.length
            displyALLissues(filtterIssus)
            })
 
})


loadData()

document.getElementById("search-btn").addEventListener("click", () => {
    const showOnly2 = (id1, id2, id3)=>{
    const allBtn = document.getElementById("all-btn")
    const openBtn = document.getElementById("open-btn")
    const closeBtn = document.getElementById("close-btn")
    allBtn.classList.add("active")
    openBtn.classList.add("active")
    closeBtn.classList.add("active")

    const selected1 = document.getElementById(id1)
    const selected2 = document.getElementById(id2)
    const selected3 = document.getElementById(id3)
    selected1.classList.remove("active")
    selected2.classList.remove("active")
    selected3.classList.remove("active")
    }
    showOnly2("all-btn", "open-btn", "close-btn")


    const input = document.getElementById("search-input");
    const searchValue = input.value.trim().toLowerCase();

    if (!searchValue) {
        alert("not found")
        return;
    }

    fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${encodeURIComponent(searchValue)}`)
        .then(res => res.json())
        .then(data => {
           // console.log(data.data);
            
            const allIssues = data.data;
             const filtterWords = allIssues.filter(data=>data.title.toLowerCase().includes(searchValue))
            displyALLissues(filtterWords);
        });
});