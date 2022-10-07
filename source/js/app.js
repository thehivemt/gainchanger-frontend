/* global bootstrap */
// core version + lazy
import Swiper, { EffectFade, Autoplay } from "swiper";
import * as Popper from "@popperjs/core";
import "bootstrap/js/dist/dropdown.js";
import "bootstrap/js/dist/tab.js";
import Collapse from "bootstrap/js/dist/collapse.js";
import "bootstrap/js/dist/button.js";
import Modal from "bootstrap/js/dist/modal.js";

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

GainChanger.on(document, "click", "[data-order-modal]", function (event) {
	event.preventDefault();
	const url = event.target.dataset.url;
	const orderModal = document.getElementById("orderModal");
	const orderModalEntries = document.getElementById("orderModalEntries");
	const bootstrapModal = new Modal(orderModal);

	orderModalEntries.innerHTML = '';
	bootstrapModal.show();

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

			const status = data.status.split(":");

			orderModal.classList.add('loaded');

			document.getElementById("orderModalTitle").innerHTML = data.title;
			document.getElementById(
				"orderModalStatus"
			).innerHTML = `<span class="status ${status[0]}">${status[1]}</span>`;
			orderModalEntries.innerHTML = html;
		}
	});
});

GainChanger.on(document, "click", "[data-ajax-modal]", function (event) {
	event.preventDefault();
	const url = event.target.dataset.url;
	const title = event.target.dataset.modalTitle || "";
	let ajaxModal = document.getElementById("ajaxModal");

	if (!ajaxModal) {
		ajaxModal = document.createElement("div");
		ajaxModal.setAttribute("id", "ajaxModal");
		ajaxModal.setAttribute("class", "modal fade");
		ajaxModal.setAttribute("tabindex", "-1");
		ajaxModal.innerHTML = `<div class="modal-dialog modal-dialog-centered modal-dialog-scrollable"><div class="modal-content"><div class="modal-header"><h5 class="modal-title" id="ajaxModalTitle"></h5><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div><div id="ajaxModalContent" class="modal-body"></div></div></div>`;
		document.body.appendChild(ajaxModal);
	}

	const bootstrapModal = new Modal(ajaxModal);
	bootstrapModal.show();

	const ajaxModalContent = document.getElementById("ajaxModalContent");
	const ajaxModalTitle = document.getElementById("ajaxModalTitle");
	ajaxModalContent.innerHTML = "";
	ajaxModalTitle.innerHTML = "";
	ajaxModal.classList.remove("loaded");

	GainChanger.get(url, (r) => {
		const data = JSON.parse(r);
		ajaxModalTitle.innerHTML = title;
		ajaxModalContent.innerHTML = `<h4>${data.Title}</h4><p class="small">${data.Date}</p>${data.Content}`;
		ajaxModal.classList.remove("loaded");
	});
});

export default {GainChanger, Collapse}
