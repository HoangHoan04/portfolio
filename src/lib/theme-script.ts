/** Runs before first paint, so a stored light theme never flashes dark. Dark is the default. */
export const themeScript = `try{if(localStorage.getItem("theme")==="light"){document.documentElement.classList.replace("dark","light")}}catch{}`;
