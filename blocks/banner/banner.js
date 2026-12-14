export default function decorate(block) {
  const cells = [...block.children].flatMap((row) => [...row.children]);
  const image = cells.find((cell) => cell.querySelector('picture'));
  const title = cells.find((cell) => cell.querySelector('h1, h2, h3, h4, h5, h6'));
  const cta = cells.find((cell) => cell.querySelector('a[href]'));
  const description = cells.find((cell) => (
    cell !== image
    && cell !== title
    && cell !== cta
    && cell.textContent.trim()
  ));

  image?.classList.add('banner-image');
  title?.classList.add('banner-title');
  description?.classList.add('banner-description');
  cta?.classList.add('banner-cta');

  const content = document.createElement('div');
  content.className = 'banner-content';
  [title, description, cta].forEach((cell) => {
    if (cell) content.append(cell);
  });

  const layout = document.createElement('div');
  if (image) layout.append(image);
  layout.append(content);
  block.replaceChildren(layout);
}
