export default function decorate(block) {
  const cells = [...block.children].flatMap((row) => [...row.children]);
  const elements = cells.flatMap((cell) => [...cell.children]);
  const picture = block.querySelector('picture');
  const image = picture?.closest('p') || picture;
  const title = block.querySelector('h1, h2, h3, h4, h5, h6');
  const ctaLink = block.querySelector('a[href]');
  const cta = ctaLink?.closest('p') || ctaLink;
  const description = elements.filter((element) => (
    element !== image
    && element !== title
    && element !== cta
    && element.textContent.trim()
  ));

  const imageWrapper = document.createElement('div');
  imageWrapper.className = 'banner-image';
  if (image) imageWrapper.append(image);

  const titleWrapper = document.createElement('div');
  titleWrapper.className = 'banner-title';
  if (title) titleWrapper.append(title);

  const descriptionWrapper = document.createElement('div');
  descriptionWrapper.className = 'banner-description';
  descriptionWrapper.append(...description);

  const ctaWrapper = document.createElement('div');
  ctaWrapper.className = 'banner-cta';
  if (cta) ctaWrapper.append(cta);

  const content = document.createElement('div');
  content.className = 'banner-content';
  [titleWrapper, descriptionWrapper, ctaWrapper].forEach((wrapper) => {
    if (wrapper.childElementCount) content.append(wrapper);
  });

  const layout = document.createElement('div');
  if (image) layout.append(imageWrapper);
  layout.append(content);
  block.replaceChildren(layout);
}
