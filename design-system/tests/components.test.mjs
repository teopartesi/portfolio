import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Button, ButtonLink } from "../dist/index.js";
test("la navigation conserve son ancre et ses attributs en rendu serveur", () => {
  const html = renderToStaticMarkup(createElement(ButtonLink, {href:"#experience", variant:"secondary"}, "Parcours"));
  assert.match(html, /^<a /); assert.match(html, /href="#experience"/); assert.match(html, /ds-button--secondary/);
});
test("une action désactivée utilise le comportement HTML natif et ne soumet pas un formulaire", () => {
  const html = renderToStaticMarkup(createElement(Button, {disabled:true}, "Envoyer"));
  assert.match(html, /<button /); assert.match(html, /type="button"/); assert.match(html, /disabled=""/);
});
