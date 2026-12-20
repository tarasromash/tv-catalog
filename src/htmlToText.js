// Опис серіалу приходить як HTML. Беремо з нього лише текст, щоб не
// вставляти чужу розмітку на сторінку.
export function htmlToText(html) {
  const parsed = new DOMParser().parseFromString(html ?? '', 'text/html')
  return parsed.body.textContent.trim()
}
