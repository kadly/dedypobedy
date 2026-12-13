import * as React from "react"
import "./src/styles.css"
import Layout from "./src/components/layout"

export const wrapRootElement = ({ element }) => {
  return <Layout>{element}</Layout>
}

// Текущий путь: GoatCounter сам считает первичную загрузку, а переходы
// внутри сайта (Gatsby подменяет страницу без перезагрузки) — здесь.
// Значение задаётся при загрузке модуля, поэтому первый onRouteUpdate
// совпадает с ним и не даёт двойного просмотра.
let lastPath =
  typeof window !== "undefined"
    ? window.location.pathname + window.location.search
    : null;

export const onRouteUpdate = ({ location }) => {
  if (!location) return;

  const savedPosition = sessionStorage.getItem('mainPageScrollPosition');
  // Restore scroll position if we're returning to the main page and have a saved position
  if (location.pathname === '/' && savedPosition) {
    setTimeout(() => {
      // The timeout gives the page time to render before scrolling
      window.scrollTo(0, parseInt(savedPosition, 10));
      sessionStorage.removeItem('mainPageScrollPosition');
    }, 100);
  }

  const path = location.pathname + location.search;
  if (path === lastPath) return;
  lastPath = path;

  // Блокировщики могут не дать загрузиться count.js — тогда просто пропускаем.
  if (window.goatcounter && typeof window.goatcounter.count === "function") {
    window.goatcounter.count({ path });
  }
};
