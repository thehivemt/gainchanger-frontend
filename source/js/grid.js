/* global settings, Tooltip*/

import { Grid, html } from "gridjs";
import Tooltip from "bootstrap/js/dist/tooltip.js";

function parseData(data) {
	const properties = Object.fromEntries(gridColumns().map((k) => [k.id, ""]));
	return data.map((r) => {
		return Object.assign({}, properties, r);
	});
}

function parseColumns() {
	return settings.results.columns.map((i) => {
		if (typeof i === "object") {
			i.id = "id" in i ? i.id : i.name.replace(/[^a-zA-Z0-9]+/g, "");
			i.title = i.name;
			i.sort = "sort" in i ? i.sort : true;
			return i;
		} else {
			return i;
		}
	});
}

function gridColumns() {
	const toolTipIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-info-circle-fill" viewBox="0 0 16 16"><path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/></svg>`;

	const columns = parseColumns().map((i) => {
		if (typeof i === "object") {
			let formatter = null;

			if ("formatter" in i && typeof i.formatter === "function") {
				formatter = (cell, row) => html(i.formatter(cell, row));
			}

			const obj = {
				id: i.id,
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

	// columns.push({
	// 	id: "actions",
	// 	name: "",
	// 	sort: false,
	// 	formatter: (_, row) =>
	// 		html(
	// 			`<a href='#${row.id}' class="btn btn-sm btn-primary">View Details</a>`
	// 		),
	// });

	return columns;
}

function getRequestURL(params = {}) {
	const { prev, limit, page, order, dir } = params;
	const requestURL = "prev" in params ? params.prev : settings.requestURL;
	const url = new URL(requestURL);
	const searchParams = new URLSearchParams(url.search);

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

	return `${url.origin}${url.pathname}?${searchParams.toString()}`;
}

new Grid({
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
		enabled: "pagination" in settings ? settings.pagination : true,
		limit: "limit" in settings ? settings.limit : 10,
		server: {
			url: (prev, page, limit) => getRequestURL({ prev, page, limit }),
		},
	},
	columns: gridColumns(),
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
