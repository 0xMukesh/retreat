function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    node.setAttribute(key, value);
  }
  node.append(...children);
  return node;
}

async function renderProjects(
  url = "./data/projects.json",
  target = "#projects",
) {
  const root = document.querySelector(target);
  if (!root) return;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const projects = await res.json();

    const list = el("ol");

    for (const p of projects) {
      const desc = document.createElement("span");
      desc.innerHTML = p.description;

      list.append(
        el(
          "li",
          {},
          el("a", p.repo_link !== "" ? { href: p.repo_link } : {}, p.name),
          ": ",
          ...desc.childNodes,
          ", by ",
          el(
            "a",
            { href: `https://github.com/${p.author.gh_username}` },
            p.author.name,
          ),
          ".",
        ),
      );
    }

    root.replaceChildren(list);
  } catch (err) {
    console.error("Failed to load projects:", err);
    root.textContent = "Couldn't load the projects list";
  }
}

document.addEventListener("DOMContentLoaded", () => renderProjects());
