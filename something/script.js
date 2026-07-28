const scene = document.getElementById("scene");
const headline = document.getElementById("headline");
const toggle = document.getElementById("toggle");

toggle.onclick = () => {
	const update = () => {
		if (scene.classList.contains("state-one")) {
			scene.classList.replace("state-one", "state-two");
			headline.textContent = "Focus on What Matters";

			scene.querySelector(".t1").textContent = "Performance";
			scene.querySelector(".t2").textContent = "Reliability";

			scene.querySelector(".t3")?.remove();
		} else {
			scene.classList.replace("state-two", "state-one");
			headline.textContent = "Discover Features";

			scene.querySelector(".t1").textContent = "Speed";
			scene.querySelector(".t2").textContent = "Security";

			const tile = document.createElement("div");
			tile.className = "tile t3";
			tile.textContent = "Scale";
			scene.appendChild(tile);
		}
	};

	if (document.startViewTransition) {
		document.startViewTransition(update);
	} else {
		update();
	}
};
