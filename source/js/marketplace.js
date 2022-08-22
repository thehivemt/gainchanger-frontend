/* global jQuery, $, filters*/

const FilterTypes = {
	range: ({ id, title, range }) => `
		<div class="filter-item filter-range" id="filter_${id}" data-id="${id}">
			<div class="dropdown">
				<button class="btn btn-white dropdown-toggle" type="button" data-bs-toggle="dropdown">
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
	tags: ({ id, title, items, cols }) => {
		const buttons = items.map((item)=>`<button type="button" class="btn btn-sm" data-bs-toggle="button" data-id="${item.id}">${item.title}</button>`).join('');
		const grid = cols ? `grid-${cols}` : 'grid-3';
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
		}).on('click', '.filter-tags-buttons button', function(event) {
			event.preventDefault();
			const p = $(this).closest('.filter-tags-buttons');
			const b = $('.btn > .badge', $(this).closest('.filter-item'));
			const num = p.find('button.active').length;
			if (num) {b.show()}else{b.hide()}
			b.text(num);
		});
});
