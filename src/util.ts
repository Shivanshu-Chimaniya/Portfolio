interface Configs {
    ViewTransition: boolean;
}

export const themes: string[] = ["dark", "retro", "light"];
export let configs: Configs = {
    ViewTransition: true,
}

export const changeTheme = (theme: string) => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
};

export const changeConfigs = (newConfigs: Configs) => {
    localStorage.setItem("configs", JSON.stringify(newConfigs));
    configs = newConfigs;
};