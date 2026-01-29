function render() {
  const app = document.querySelector("#app");

  const title = document.createElement("h1");
  title.textContent = "BUNNY COLORS";

  title.addEventListener("click", () => {
    document.body.style.backgroundColor = "dodgerblue";
  });

  app.append(title);
}

render();
