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

const GainChanger = {
	on(elementParent, eventName, elementSelector, handler) {
		elementParent.addEventListener(
			eventName,
			function (e) {
				// loop parent nodes from the target to the delegation node
				for (
					var target = e.target;
					target && target != this;
					target = target.parentNode
				) {
					if (target.matches(elementSelector)) {
						handler.call(target, e);
						break;
					}
				}
			},
			false
		);
	},
	get(url, callback, errorHandler) {
		var request = new XMLHttpRequest();
		request.open("GET", url, true);
		request.onload = function () {
			if (this.status >= 200 && this.status < 400) {
				callback(this.response);
			} else if (errorHandler) {
				errorHandler();
			}
		};
		request.send();
	},
};

GainChanger.on(document, "click", "[data-open-panel]", function (event) {
	event.preventDefault();
	const id = event.target.dataset.openPanel;
	if (id) {
		document.body.classList.add(id + "--open");
		document.getElementById(id).classList.add("active");
	}
});

GainChanger.on(document, "click", "[data-close-panel]", function (event) {
	event.preventDefault();
	const id = event.target.dataset.closePanel;
	if (id) {
		document.body.classList.remove(id + "--open");
		document.getElementById(id).classList.remove("active");
	}
});

GainChanger.on(document, "click", "[data-order-panel]", function (event) {
	event.preventDefault();
	const url = event.target.dataset.url;
	const orderPanel = document.getElementById("orderPanel");
	const orderPanelEntries = document.getElementById("orderPanelEntries");

	orderPanelEntries.innerHTML = "";
	orderPanel.classList.remove("loaded");
	orderPanel.classList.add("active");

	document.body.classList.remove("orderPanel--open");

	GainChanger.get(url, (r) => {
		const data = JSON.parse(r);
		if (data.entries) {
			const html = data.entries
				.map((i) => {
					let html = `<div class="order-notes-entry">
					<div class="divider-text"><span>${i.date}</span></div>
					<div class="d-flex align-items-center mb-2">
						<div class="avatar me-3"><img src="${i.avatar}" alt=""></div>
						<span class="username">${i.username}</span>
					</div>
					<div class="small">${i.comment}</div>
					`;

					if (i.filename) {
						html += `<div class="mt-3"><button class="btn btn-sm btn-outline-dark d-flex align-items-center"><span class="me-2 icon-box-arrow-down"></span> ${i.filename}</button></div>`;
					}

					html += `</div>`;

					return html;
				})
				.join("")
				.replace(/^\s+|\s+$/gm, "");

			document.getElementById("orderPanelTitle").innerHTML = data.title;
			const status = data.status.split(':');
			document.getElementById("orderPanelStatus").innerHTML = `<span class="status ${status[0]}">${status[1]}</span>`;
			orderPanelEntries.innerHTML = html;

			setTimeout(() => {
				orderPanel.classList.add("loaded");
			}, 909);
		}
	});
});

GainChanger.on(document, "click", "[data-ajax-panel]", function (event) {
	event.preventDefault();
	const url = event.target.dataset.url;
	let ajaxPanel = document.getElementById("ajaxPanel");

	if (!ajaxPanel) {
		ajaxPanel = document.createElement("div");
		ajaxPanel.setAttribute("id", "ajaxPanel");
		ajaxPanel.setAttribute("class", "panel panel-modal");
		ajaxPanel.innerHTML = `<div class="panel-modal-inner shadow">
		<div class="position-absolute top-0 end-0 p-3"><button class="btn btn-close" data-close-panel="ajaxPanel"></button></div>
		<div class="panel-modal-content" id="ajaxPanelContent"></div>
		</div>
		<div class="panel-overlay"></div>`;
		document.body.appendChild(ajaxPanel);
	}

	const ajaxPanelContent = document.getElementById("ajaxPanelContent");
	ajaxPanelContent.innerHTML = "";
	ajaxPanel.classList.remove("loaded");
	ajaxPanel.classList.add("active");

	document.body.classList.remove("ajaxPanel--open");

	GainChanger.get(url, (r) => {
		const data = JSON.parse(r);
		ajaxPanelContent.innerHTML = `<h4>${data.Title}</h4><p class="small">${data.Date}</p>${data.Content}`;
		ajaxPanel.classList.remove("loaded");
	});
});
