/* global jQuery, $, filters*/

//https://gridjs.io/docs/examples/server-side-pagination
//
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
					<div class="d-grid">
						<button class="btn btn-primary mt-2">Set Range</button>
					</div>
				</div>
			</div>
			<div class="btn-close"></div>
		</div>
		`;
	},
	tags: ({ id, title, items, cols }) => {
		const buttons = items
			.map(
				(item) =>
					`<button type="button" class="btn btn-sm" data-bs-toggle="button" data-id="${item.id}">${item.title}</button>`
			)
			.join("");
		const grid = cols ? `grid-${cols}` : "grid-3";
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

function addFilter(id) {
	$(FilterTypes[filters[id].type](filters[id])).insertBefore(
		"#addFilterButton"
	);
}
function removeFilter(id) {
	$(`#filter_${id}`).remove();
	$(`#addFilterButtonActions [data-id="${id}"]`)
		.prop("disabled", false)
		.removeClass("active");
}

jQuery(document).ready(function ($) {
	Object.keys(filters).forEach((key) => {
		const item = filters[key];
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
			if (filters[id]) {
				filters[id].id = id;
				if ($(this).is(".active")) {
					$(this).prop("disabled", true);
					addFilter(id);
				}
			}
		})
		.on("click", ".filter-tags-buttons button", function (event) {
			event.preventDefault();
			const p = $(this).closest(".filter-tags-buttons"),
				b = $(".btn > .badge", $(this).closest(".filter-item")),
				v = p.find("button.active").toArray().map((i)=>$(i).text()).join(','),
				num = p.find("button.active").length,
				f = $(this).closest(".filter-tags").find('input[type=hidden]');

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

	$("#MarketplaceFilters").on("submit", function (event) {
		event.preventDefault();
		$("#output").html($(this).serialize().split("&").join("\r\n"));
	});
});
