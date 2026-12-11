const scrollContent = document.getElementById("scroll-content");
const menu = document.getElementById("sections-list");
const sections = document.querySelectorAll(".scroll-section");

// Build one link per scroll-section
const links = {};
sections.forEach((section) => {
	const link = document.createElement("a");
	link.href = "#" + section.id;
	link.textContent = section.dataset.title || section.id;
	link.addEventListener("click", (e) => {
		e.preventDefault();
		section.scrollIntoView({ behavior: "smooth" });
	});
	menu.appendChild(link);
	links[section.id] = link;
});

// Highlight the section that crosses the middle of the scroll area
const observer = new IntersectionObserver(
	(entries) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				Object.values(links).forEach((l) => l.classList.remove("active"));
				links[entry.target.id].classList.add("active");
			}
		});
	},
	{
		root: scrollContent,
		rootMargin: "-50% 0px -50% 0px", // Detection zone is a line at mid-height
		threshold: 0,
	},
);

sections.forEach((section) => observer.observe(section));
