const saveButton = document.querySelector('.footer__save-button');
const saveDialog = document.querySelector('#save-dialog');

saveButton.addEventListener('click', () => saveDialog.showModal());

// Chrome restricts external SVG use references when index.html is opened locally.
if (location.protocol === 'file:') {
  document.querySelectorAll('use[href="./svg/floppy.svg#floppy"]').forEach((icon) => {
    icon.setAttribute('href', '#local-floppy');
  });
}
