// core version + lazy
import Swiper, { EffectFade, Autoplay } from "swiper";
import * as Popper from "@popperjs/core";
import "bootstrap/js/dist/dropdown.js";
import "bootstrap/js/dist/tab.js";
import "bootstrap/js/dist/collapse.js";
import "bootstrap/js/dist/button.js";
// import Tooltip from "bootstrap/js/dist/tooltip.js";

new Swiper(".swiper", {
	modules: [EffectFade, Autoplay],
	effect: "fade",
	fadeEffect: {
		crossFade: true,
	},
	autoplay: {
		delay: 6000,
	},
});

document.addEventListener("paste", function (e) {
	if (e.target.type === "text") {
		var data = e.clipboardData.getData("Text");
		if (!/^\d*$/.test(data)) {
			return false;
		}
		data = data.split("");
		[].forEach.call(
			document.querySelectorAll(".verification-code input"),
			(node, index) => {
				node.value = data[index];
			}
		);
	}
});

document.querySelectorAll(".verification-code input").forEach((input) => {
	input.addEventListener("keypress", (event) => {
		if (!/^\d*$/.test(event.key)) {
			event.preventDefault();
		}
	});
	input.addEventListener("paste", (event) => {
		const data = event.clipboardData.getData("Text");
		if (!/^\d*$/.test(data)) {
			event.preventDefault();
		}
	});
});

document.querySelectorAll("[data-open-panel]").forEach((el) => {
	el.addEventListener(
		"click",
		(e) => {
			e.preventDefault();
			const id = e.currentTarget.dataset.openPanel;
			if (id) {
				document.body.classList.add(id + "--open");
				document.getElementById(id).classList.add("active");
			}
		},
		false
	);
});

document.querySelectorAll("[data-close-panel]").forEach((el) => {
	el.addEventListener(
		"click",
		(e) => {
			const id = e.currentTarget.dataset.closePanel;
			if (id) {
				document.body.classList.remove(id + "--open");
				document.getElementById(id).classList.remove("active");
			}
		},
		false
	);
});