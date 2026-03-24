export function showScreen(screen) {
    document.querySelectorAll(".container > div").forEach(div => div.classList.add("hidden"));
    document.getElementById(screen).classList.remove("hidden");
}

export function renderQuestion(q, index, total) {
    document.getElementById("question").innerText = q.question;
    document.getElementById("progress").innerText = `${index+1}/${total}`;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach(opt => {
        const btn = document.createElement("button");
        btn.innerText = opt;
        btn.onclick = () => selectOption(btn, opt);
        optionsDiv.appendChild(btn);
    });
}

let selected = null;
export function selectOption(btn, value) {
    document.querySelectorAll("#options button").forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
    selected = value;
}

export function getSelected() {
    return selected;
}

export function clearSelection() {
    selected = null;
}