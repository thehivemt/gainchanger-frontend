/* global jQuery, $, settings, Tooltip*/

import { Grid, html } from "gridjs";
import Tooltip from "bootstrap/js/dist/tooltip.js";

const FilterTypes = {
	range: ({ id, title, field, range }) => {
		let from_args, to_args;
		if (field == "number") {
			from_args = `type="number" placeholder="${range.from.placeholder}" min="${range.from.min}" max="${range.from.max}"`;
			to_args = `type="number" placeholder="${range.to.placeholder}" min="${range.to.min}" max="${range.to.max}"`;
		} else {
			from_args = `type="text" placeholder="${range.from.placeholder}"`;
			to_args = `type="text" placeholder="${range.to.placeholder}"`;
		}
		return `
		<div class="filter-item filter-range" id="filter_${id}" data-id="${id}">
			<div class="dropdown">
				<button class="btn btn-white dropdown-toggle" type="button" data-bs-toggle="dropdown">
				${title} <div class="filter-range-labels"><span data-id="${id}_from" class="ms-2">0</span> <span class="mx-1">-</span> <span data-id="${id}_to">∞</span></div>
				</button>
				<div class="dropdown-menu p-3">
					<div class="filter-range-fields">
						<div>
							<label class="form-label">From</label>
							<input name="${id}_from" data-label="${id}_from" class="form-control" ${from_args}>
						</div>
						<div>
							<label class="form-label">To</label>
							<input name="${id}_to" data-label="${id}_to" class="form-control" ${to_args}>
						</div>
					</div>
				</div>
			</div>
			<div class="btn-close"></div>
		</div>
		`;
	},
	tags: ({ id, title, items, cols }) => {
		const grid = cols ? `grid-${cols}` : "grid-3";
		const buttons = items
			.map((item) => {
				const active = item.active ? "active" : "";
				return `<button type="button" class="btn btn-sm ${active}" data-bs-toggle="button" data-id="${item.id}">${item.title}</button>`;
			})
			.join("");
		return `
		<div class="filter-item filter-tags" id="filter_${id}" data-id="${id}">
			<div class="dropdown">
				<button class="btn btn-white dropdown-toggle" type="button" data-bs-toggle="dropdown" data-bs-auto-close="outside">
				${title} <span class="badge"></span>
				</button>
				<div class="dropdown-menu p-3 filter-tags-dropdown">
					<div class="filter-tags-buttons ${grid}">
						${buttons}
					</div>
				</div>
			</div>
			<div class="btn-close"></div>
			<input type="hidden" name="${id}">
		</div>
		`;
	},
};

function addFilter(filter) {
	$(FilterTypes[filter.type](filter)).insertBefore("#addFilterButton");
}

function removeFilter(id) {
	$(`#filter_${id}`).remove();
	$(`#addFilterButtonActions [data-id="${id}"]`)
		.prop("disabled", false)
		.removeClass("active");
}

function parseColumns() {
	return settings.results.columns.map((i) => {
		if (typeof i === "object") {
			i.id = "id" in i ? i.id : i.name.replace(/[^a-zA-Z0-9]+/g, "");
			i.hidden = "hidden" in i ? i.hidden : false;
			i.title = i.name;
			i.sort = "sort" in i ? i.sort : true;
			return i;
		} else {
			return i;
		}
	});
}

function gridColumns() {
	const toShow = $("#customiseTableColumns")
		.find("button.active")
		.toArray()
		.map((i) => $(i).data("id"));

	const toolTipIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-info-circle-fill" viewBox="0 0 16 16"><path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/></svg>`;

	const columns = parseColumns().map((i) => {
		if (typeof i === "object") {
			let formatter = null;
			if ("formatter" in i && typeof i.formatter === "function") {
				formatter = (cell) => html(i.formatter(cell));
			}

			const obj = {
				id: i.id,
				hidden: !toShow.includes(i.id),
				formatter,
				name:
					"tooltip" in i
						? html(
								`${i.name} <span class="ms-2 text-light" data-bs-toggle="tooltip" data-bs-title="${i.tooltip}">${toolTipIcon}</span>`
						  )
						: i.name,
			};

			if (i.sort == false) {
				obj.sort = false;
			}

			return obj;
		} else {
			return i;
		}
	});

	columns.push({
		id: "actions",
		name: "",
		sort: false,
		formatter: (_, row) =>
			html(`
				<a href='#${row.id}' class="btn btn-sm btn-dark"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-eye" viewBox="0 0 16 16"><path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/><path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/></svg></a>
				<a href='#${row.id}' class="btn btn-sm btn-dark"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-cart-fill" viewBox="0 0 16 16"><path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/></svg></a>
				`),
	});

	return columns;
}

let grid;

function getFormData() {
	const data = {};
	$("#marketplaceFilters")
		.serializeArray()
		.forEach((i) => {
			if (i.value.trim() != "") {
				data[i.name] = i.value;
			}
		});

	return data;
}

function parseData(data) {
	const properties = Object.fromEntries(gridColumns().map((k) => [k.id, ""]));
	return data.map((r) => {
		console.log(r);
		return Object.assign({}, properties, r);
	});
}

function getRequestURL(params = {}) {
	const { prev, limit, page, order, dir } = params;
	const requestURL = "prev" in params ? params.prev : settings.requestURL;
	const url = new URL(requestURL);
	const searchParams = new URLSearchParams(url.search);

	for (const [key, value] of Object.entries(getFormData())) {
		searchParams.set(key, value);
	}

	if (order) {
		searchParams.set("order", order);
	}

	if (dir) {
		searchParams.set("dir", dir);
	}

	if (limit) {
		searchParams.set("limit", limit);
	}

	if (page) {
		searchParams.set("offset", page * limit);
	}

	$("#output").html(searchParams.toString().split("&").join("\r\n"));

	return `${url.origin}${url.pathname}?${searchParams.toString()}`;
}

function loadResults(customise) {
	let page = 0;
	let columns = gridColumns();

	if (customise) {
		const currentPage = Number($(".gridjs-currentPage").text());
		page = currentPage - 1;
	}

	$("#results").remove();
	$('<div id="results" class="mt-1"></div>').insertAfter(
		"#marketplaceFilters"
	);

	grid = new Grid({
		sort: {
			multiColumn: false,
			server: {
				url: (prev, columns) => {
					if (!columns.length) return prev;

					const col = columns[0];
					const dir = col.direction === 1 ? "asc" : "desc";
					const order = gridColumns()[col.index].id;

					return getRequestURL({ prev, order, dir });
				},
			},
		},
		pagination: {
			enabled: true,
			limit: 10,
			page: page,
			server: {
				url: (prev, page, limit) =>
					getRequestURL({ prev, page, limit }),
			},
		},
		columns: columns,
		className: {
			table: "table table-hover table-striped",
			thead: "table-dark",
		},
		server: {
			url: getRequestURL(),
			then: (data) => {
				return parseData(data.results);
			},
			total: (data) => data.count,
		},
	}).render(document.getElementById("results"));

	const tooltipTriggerList = document.querySelectorAll(
		'[data-bs-toggle="tooltip"]'
	);

	const tooltipList = [...tooltipTriggerList].map(
		(tooltipTriggerEl) => new Tooltip(tooltipTriggerEl)
	);
}

jQuery(document).ready(function ($) {
	Object.keys(settings.filters).forEach((key) => {
		const item = settings.filters[key];
		$("#addFilterButtonActions").append(
			`<button type="button" class="btn btn-sm" data-bs-toggle="button" data-id="${key}">${item.title}</button>`
		);
	});

	$("[data-s2]").select2({
		theme: "bootstrap-5",
	});

	$("body")
		.on("click", ".filter-item .btn-close", function (event) {
			event.preventDefault();
			const id = $(this).closest(".filter-item").data("id");
			removeFilter(id);
		})
		.on("click", "#addFilterButtonActions .btn", function (event) {
			event.preventDefault();
			const id = $(this).data("id");
			if (settings.filters[id]) {
				settings.filters[id].id = id;
				if ($(this).is(".active")) {
					$(this).prop("disabled", true);
					addFilter(settings.filters[id]);
				}
			}
		})
		.on("click", ".filter-tags-buttons button", function (event) {
			event.preventDefault();
			const p = $(this).closest(".filter-tags-buttons"),
				b = $(".btn > .badge", $(this).closest(".filter-item")),
				v = p
					.find("button.active")
					.toArray()
					.map((i) => $(i).text())
					.join(", "),
				num = p.find("button.active").length,
				f = $(this).closest(".filter-tags").find("input[type=hidden]");

			if (num) {
				b.show();
			} else {
				b.hide();
			}

			b.text(num);
			f.val(v);
		})
		.on("keyup", ".filter-range-fields input", function (event) {
			$(`[data-id=${$(this).data("label")}]`).text($(this).val());
		});

	$("#marketplaceSubmitBtn").on("click", function (event) {
		event.preventDefault();
		loadResults();
	});

	//add filters to customise table

	parseColumns()
		.map((i) => ({
			id: i.id,
			title: i.title,
			active: !i.hidden,
		}))
		.forEach((item) => {
			if (item.id !== "actions") {
				$("#customiseTableColumns").append(
					`<button type="button" class="btn btn-sm ${
						item.active && "active"
					}" data-bs-toggle="button" data-id="${item.id}">${
						item.title
					}</button>`
				);
			}
		});

	$("#customiseTableColumns").on("click", "button", function (event) {
		event.preventDefault();

		if (grid) {
			loadResults(true);
		}
	});
});
