import Collapse from "bootstrap/js/dist/collapse.js";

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
	}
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

const estimateForm = document.getElementById("estimateForm"),
	estimateResult = document.getElementById("estimateResult"),
	estimateValue = document.getElementById("estimateValue"),
	linkCostEstimatorPanel = document.getElementById("linkCostEstimatorPanel"),
	estimateFormCollapse = new Collapse("#estimateForm", {
		toggle: false,
	}),
	estimateResultCollapse = new Collapse("#estimateResult", {
		toggle: false,
	});

document
	.getElementById("domainRatingRange")
	.addEventListener("input", (event) => {
		document.getElementById("domainRating").value = event.target.value;
		event.preventDefault();
	});

document.getElementById("domainRating").addEventListener("input", (event) => {
	const n = event.target.value <= 100 ? event.target.value : 100;
	document.getElementById("domainRating").value = n;
	document.getElementById("domainRatingRange").value = n;
	event.preventDefault();
});

const trafficValue = (v) => {
		v = v.replace(/[^\d.]+/g, "");
		const k = v < 1000;
		const n = k ? v : 1;
		const u = k ? "K" : "M+";
		return `${n}${u}`;
	},
	trafficRange = document.getElementById("trafficRange"),
	trafficInput = document.getElementById("trafficInput");

trafficInput.addEventListener("focusin", (event) => {
	event.target.value = "";
	event.preventDefault();
});

trafficInput.addEventListener("focusout", (event) => {
	const v = event.target.value.replace(/[^\d.]+/g, "");
	const n = v || trafficRange.value;
	event.target.value = trafficValue(n);
	trafficRange.value = v;
	event.preventDefault();
});

trafficRange.addEventListener("input", (event) => {
	trafficInput.value = trafficValue(event.target.value);
	event.preventDefault();
});

const domainRating = document.getElementById("domainRating"),
	domainRatingRange = document.getElementById("domainRatingRange");

domainRating.addEventListener("focusin", (event) => {
	event.target.value = "";
	event.preventDefault();
});

domainRating.addEventListener("focusout", (event) => {
	const n = event.target.value || domainRatingRange.value;
	event.target.value = n;
	// trafficRange.value = v;
	event.preventDefault();
});

domainRating.addEventListener("input", (event) => {
	const n = event.target.value <= 100 ? event.target.value : 100;
	domainRating.value = n;
	domainRatingRange.value = n;
	event.preventDefault();
});

document.getElementById("tryAgain").addEventListener("click", (event) => {
	estimateResultCollapse.hide();
	estimateFormCollapse.show();
});

document.getElementById("traffic").addEventListener("input", (event) => {
	const n = event.target.value.replace(/[^\d.]+/g, "");
	event.target.value = new Intl.NumberFormat().format(n);
});

let t = 0;

estimateForm.addEventListener("submit", (event) => {
	event.preventDefault();

	if (t < 2) {
		const url =
			"https://demo.hive.com.mt/gainchanger/api/link-cost-estimator.php";
		const params = new URLSearchParams(
			new FormData(estimateForm)
		).toString();

		var request = new XMLHttpRequest();
		request.open("GET", `${url}?${params}`, true);
		request.onload = function () {
			if (this.status >= 200 && this.status < 400) {
				t++;
				const data = JSON.parse(this.response);
				estimateResultCollapse.show();
				estimateFormCollapse.hide();
				estimateValue.innerHTML = data.value;
			}
		};
		request.send();
	} else {
		linkCostEstimatorPanel.classList.add("active");
	}
});
