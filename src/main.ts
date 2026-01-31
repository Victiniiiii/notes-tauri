import { invoke } from "@tauri-apps/api/core";

let greetInputEl = document.getElementById("greet-input") as HTMLInputElement;
let greetMsgEl = document.getElementById("greet-msg");

async function greet() {
	if (greetMsgEl && greetInputEl) {
		greetMsgEl.textContent = await invoke("greet", {
			name: greetInputEl.value,
		});
	}
}

window.addEventListener("DOMContentLoaded", () => {
	document.querySelector("#greet-form")?.addEventListener("submit", e => {
		e.preventDefault();
		greet();
	});
});
