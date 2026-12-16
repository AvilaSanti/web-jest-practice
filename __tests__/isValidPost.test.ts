import { isValidPost } from "../src/utils/validate.js"

test("devuelve true cuando se proporcionan tanto el título como el contenido", () => {
    expect(isValidPost({ title: "CyberPunk 2077", content: "400 paginas"})).toBe(true);
});

test("devuelve false cuando el título está vacío", () => {
    expect(isValidPost({ title: "", content: "400 paginas"})).toBe(false);
});

test("devuelve false cuando el contenido está vacío", () => {
    expect(isValidPost({ title: "CyberPunk 2077", content: ""})).toBe(false);
});

test("devuelve false cuando el título contiene solo espacios", () => {
    expect(isValidPost({ title: " ", content: "400 paginas"})).toBe(false);
});

test("devuelve false cuando el contenido contiene solo espacios", () => {
    expect(isValidPost({ title: "CyberPunk 2077", content: " "})).toBe(false);
});