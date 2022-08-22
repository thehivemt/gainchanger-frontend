/* global jQuery, filters*/

const FilterTypes = {
	range: ({ id, title, range }) => `
		<div class="filter-item filter-range">
			<div class="dropdown">
				<button id="filter${id}" class="btn btn-white dropdown-toggle" type="button" data-bs-toggle="dropdown">
				${title} <span class="mx-2">0 - ∞</span>
				</button>
				<div class="dropdown-menu p-3">
					<div class="filter-range-fields">
						<div>
							<label class="form-label">From</label>
							<input type="number" class="form-control" min="${range.from.min}" max="${range.from.max}">
						</div>
						<div>
							<label class="form-label">To</label>
							<input type="number" class="form-control" min="${range.to.min}" max="${range.to.max}">
						</div>
					</div>
					<div class="d-grid">
						<button class="btn btn-primary mt-2">Set Range</button>
					</div>
				</div>
			</div>
			<div class="btn-close"></div>
		</div>
		`,
	tags: ({ id, title, items }) => `
		<div class="filter-item filter-tags">
			<div class="dropdown">
				<button id="filter${id}" class="btn btn-white dropdown-toggle" type="button" data-bs-toggle="dropdown" data-bs-auto-close="outside">
				${title} <span class="badge">4</span>
				</button>
				<div class="dropdown-menu p-3 filter-tags-dropdown">
					<div class="filter-tags-buttons grid-3">
						<button type="button" class="btn btn-sm" data-bs-toggle="button">Crypto</button>
						<button type="button" class="btn btn-sm" data-bs-toggle="button">Casino</button>
						<button type="button" class="btn btn-sm" data-bs-toggle="button">Adult</button>
						<button type="button" class="btn btn-sm" data-bs-toggle="button">CBD</button>
						<button type="button" class="btn btn-sm" data-bs-toggle="button">Pay Day</button>
					</div>
				</div>
			</div>
			<div class="btn-close"></div>
		</div>
		`,
};

function addFilter(item) {}

jQuery(document).ready(function ($) {
	Object.keys(filters).forEach((key) => {
		const item = filters[key];
		$("#addFilterButtons").append(
			`<button type="button" class="btn btn-sm" data-bs-toggle="button" data-id="${key}">${item.title}</button>`
		);
	});

	$("[data-s2]").select2({
		theme: "bootstrap-5",
	});

	$("body")
		.on("click", ".filter-item .btn-close", function (event) {
			event.preventDefault();
			$(this).closest(".filter-item").remove();
		})
		.on("click", "#addFilterButtons .btn", function (event) {
			event.preventDefault();
			const id = $(this).data("id");
			if (filters[id]) {
				filters[id].id = id;
				console.log(FilterTypes[filters[id].type](filters[id]));
			}
		});
});
