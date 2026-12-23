const COMMAND_PREFIX = /^\s*(goto\s+)?(jump\s+)?/i;

function requireElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Goto menu is missing ${selector}`);
  return element;
}

function isTyping(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || target.matches("input, textarea, select"))
  );
}

export function initGotoMenu() {
  const dialog = requireElement<HTMLDialogElement>("#goto-menu");
  const input = requireElement<HTMLInputElement>("#goto-query");
  const emptyMessage = requireElement<HTMLElement>("#goto-empty");
  const options = [
    ...dialog.querySelectorAll<HTMLAnchorElement>("[role=option]"),
  ];
  let visibleOptions = options;
  let selectedIndex = 0;

  function select(index: number) {
    selectedIndex = index;
    const selected = visibleOptions[index];
    options.forEach((option) =>
      option.setAttribute("aria-selected", String(option === selected)),
    );
    if (selected) {
      input.setAttribute("aria-activedescendant", selected.id);
      selected.scrollIntoView({ block: "nearest" });
    } else {
      input.removeAttribute("aria-activedescendant");
    }
  }

  function filter() {
    const query = input.value.replace(COMMAND_PREFIX, "").trim().toLowerCase();
    options.forEach((option) => {
      option.hidden = !option.dataset.search?.includes(query);
    });
    visibleOptions = options.filter((option) => !option.hidden);
    emptyMessage.textContent = visibleOptions.length
      ? ""
      : `No bookmark named '${query}'`;
    select(0);
  }

  function open() {
    if (dialog.open) return;
    input.value = "";
    dialog.showModal();
    filter();
    // Focusing the field on touch devices would cover the menu with a keyboard.
    if (matchMedia("(pointer: coarse)").matches) {
      dialog.querySelector<HTMLElement>("[data-goto-close]")?.focus();
    } else {
      input.focus();
    }
  }

  document
    .querySelectorAll("[data-goto-open]")
    .forEach((button) => button.addEventListener("click", open));

  document.addEventListener("keydown", (event) => {
    const isSlash = event.key === "/" && !isTyping(event.target);
    const isCommandK =
      event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey);
    if (!isSlash && !isCommandK) return;
    event.preventDefault();
    open();
  });

  input.addEventListener("input", filter);
  input.addEventListener("keydown", (event) => {
    const count = visibleOptions.length;
    if (!count) return;
    if (event.key === "ArrowDown") select((selectedIndex + 1) % count);
    else if (event.key === "ArrowUp") select((selectedIndex - 1 + count) % count);
    else if (event.key === "Enter") visibleOptions[selectedIndex].click();
    else return;
    event.preventDefault();
  });

  options.forEach((option) => {
    option.addEventListener("pointermove", () => {
      const index = visibleOptions.indexOf(option);
      if (index !== selectedIndex) select(index);
    });
    option.addEventListener("click", () => dialog.close());
  });

  dialog.addEventListener("click", (event) => {
    const { target } = event;
    const isCloseButton =
      target instanceof Element && target.closest("[data-goto-close]");
    if (target === dialog || isCloseButton) dialog.close();
  });
}
