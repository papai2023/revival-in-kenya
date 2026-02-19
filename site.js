(() => {
  const current = document.body.dataset.page;
  document.querySelectorAll('.menu a[data-page]').forEach((a) => {
    if (a.dataset.page === current) a.classList.add('active');
  });
})();
