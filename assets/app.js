function navigate(page, push = true) {
  fetch(`/pages/${page}.html`)
    .then(res => {
      if (!res.ok) throw new Error("Not found");
      return res.text();
    })
    .then(html => {
      document.getElementById("content").innerHTML = html;
      if (push) {
        history.pushState({}, "", page === "home" ? "/" : `/${page}`);
      }
    })
    .catch(() => {
      document.getElementById("content").innerHTML =
        "<h2>Page not found</h2>";
    });
}

// Handle first load + refresh + 404 redirect
function initRouter() {
  const params = new URLSearchParams(window.location.search);
  let page = params.get("route");

  if (!page) {
    page = location.pathname.replace("/", "") || "home";
  }

  navigate(page, false);
}

window.onpopstate = initRouter;
initRouter();
