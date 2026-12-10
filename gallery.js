// thumb — лёгкое превью. full — фото, которое загрузится при клике.
// Чтобы добавить кадр, допишите строку в нужный раздел.
const photos = {
  family: [
    { thumb: 'photos/previews/family-01.webp', full: 'photos/family-01.jpg', alt: 'Кадр семейной съёмки 1' },
    { thumb: 'photos/previews/family-02.webp', full: 'photos/family-02.jpg', alt: 'Кадр семейной съёмки 2' }
  ],
  children: [
    { thumb: 'photos/previews/children-01.webp', full: 'photos/children-01.jpg', alt: 'Кадр детской съёмки 1' },
    { thumb: 'photos/previews/children-02.webp', full: 'photos/children-02.jpg', alt: 'Кадр детской съёмки 2' }
  ],
  schools: [
    { thumb: 'photos/previews/schools-01.webp', full: 'photos/schools-01.jpg', alt: 'Кадр школьной съёмки 1' },
    { thumb: 'photos/previews/schools-02.webp', full: 'photos/schools-02.jpg', alt: 'Кадр съёмки в детском саду' }
  ]
};

const viewer = document.querySelector('#viewer');
const fullPhoto = viewer.querySelector('img');
const status = viewer.querySelector('.viewer-status');

viewer.querySelector('.close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
viewer.addEventListener('close', () => fullPhoto.removeAttribute('src'));

fullPhoto.addEventListener('error', () => {
  if (!viewer.open) return;
  fullPhoto.hidden = true;
  status.hidden = false;
});

document.querySelectorAll('[data-gallery]').forEach(gallery => {
  const placeholder = gallery.querySelector('p');

  photos[gallery.dataset.gallery].forEach(photo => {
    const button = document.createElement('button');
    const preview = new Image();

    button.type = 'button';
    button.className = 'frame';
    button.hidden = true;
    button.style.display = 'none';
    button.setAttribute('aria-label', `Открыть фото: ${photo.alt}`);
    preview.alt = photo.alt;
    preview.loading = 'lazy';
    preview.decoding = 'async';

    preview.addEventListener('load', () => {
      placeholder.hidden = true;
      button.hidden = false;
      button.style.removeProperty('display');
    }, { once: true });

    button.addEventListener('click', () => {
      status.hidden = true;
      fullPhoto.hidden = false;
      fullPhoto.alt = photo.alt;
      viewer.showModal();
      fullPhoto.src = photo.full;
    });

    button.append(preview);
    gallery.append(button);
    // Скрытый элемент может откладывать lazy-загрузку до показа.
    // Для стартовых шести небольших превью запускаем её сразу.
    preview.loading = 'eager';
    preview.src = photo.thumb;
  });
});
