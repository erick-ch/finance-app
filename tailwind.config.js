export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts}", // asegúrate de incluir tus componentes Lit,
        "./src/components/**/*.{js,ts}", // tus componentes Lit
        "./src/pages/**/*.{js,ts}",      // tus páginas Lit
    ],
    theme: {
        extend: {},
    },
    plugins: [],
    safelist: [],
    extract: {
        js: (content) => content.match(/[^<>"'`\s]*[^<>"'`\s:]/g) || [],
    },
};
