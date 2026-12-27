/**
 * Opens the browser's print window, which can also save a PDF, with only this part of the page.
 * The name becomes the name of the PDF. See "print" in ui.css.
 */
export function printOnly(element: HTMLElement, name: string): void {
  const page = element.ownerDocument;
  const title = page.title;
  const around: HTMLElement[] = [];
  for (let parent = element.parentElement; parent; parent = parent.parentElement) {
    around.push(parent);
  }
  around.forEach((parent) => parent.classList.add('print-around'));
  element.classList.add('print-this');
  page.title = name;
  page.defaultView?.addEventListener(
    'afterprint',
    () => {
      around.forEach((parent) => parent.classList.remove('print-around'));
      element.classList.remove('print-this');
      page.title = title;
    },
    { once: true },
  );
  page.defaultView?.print();
}
