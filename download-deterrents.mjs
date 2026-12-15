document.addEventListener("contextmenu", event => event.preventDefault());

document.addEventListener("dragstart", event => {
  if (event.target.matches("img, canvas")) event.preventDefault();
});

document.addEventListener("keydown", event => {
  const key = event.key.toLowerCase();
  const save = (event.ctrlKey || event.metaKey) && key === "s";
  const source = event.ctrlKey && !event.shiftKey && key === "u";
  const inspector = event.ctrlKey && event.shiftKey && ["i", "j", "c"].includes(key);
  if (save || source || inspector || key === "f12") event.preventDefault();
});
