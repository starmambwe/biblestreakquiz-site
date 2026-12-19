'use strict';

function enablePreview(selector, change) {
  const group = document.querySelector(selector);
  if (!group) return;
  const buttons = group.querySelectorAll('button');
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      change(button, index);
    });
  });
  group.hidden = false;
}

const root = document.documentElement;
const scenes = { path: 'journey', quiet: 'sanctuary', worship: 'mountains' };
function updatePreview() {
  const { mood, scheme } = root.dataset;
  const suffix = scheme === 'dark' ? '-dark.png' : '.png';
  const icon = 'assets/' + mood + suffix;
  document.querySelector('.brand img').src = icon;
  document.querySelector('link[rel="icon"]').href = icon;
  for (const link of document.links) {
    const page = link.getAttribute('href').split(/[?#]/)[0];
    if (['index.html', 'privacy.html', 'terms.html'].includes(page)) {
      link.href = page + '?style=' + mood + '&scheme=' + scheme + link.hash;
    }
  }
  const landscape = document.querySelector('.verse img');
  if (landscape) landscape.src =
    'assets/' + scenes[mood] + '-' + scheme + (mood === 'path' ? '.jpg' : '.png');
  document.querySelectorAll('button[data-mood]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.mood === mood));
    button.querySelector('img').src = 'assets/' + button.dataset.mood + suffix;
  });
  document.querySelectorAll('button[data-scheme]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.scheme === scheme));
  });
}

const options = new URLSearchParams(location.search);
root.dataset.mood = Object.hasOwn(scenes, options.get('style')) ? options.get('style') : 'path';
const scheme = options.get('scheme');
root.dataset.scheme = ['dark', 'light'].includes(scheme)
  ? scheme : window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
enablePreview('.hero .choices:not(.lighting)', button => {
  root.dataset.mood = button.dataset.mood;
  updatePreview();
});
enablePreview('.lighting', button => {
  root.dataset.scheme = button.dataset.scheme;
  updatePreview();
});
updatePreview();

enablePreview('.answers', (_, index) => {
  document.getElementById('feedback').textContent = [
    'The table comes a few lines later, in verse 5. Here the shepherd leads the writer beside still waters.',
    'Yes, still waters. The shepherd offers both a place to rest and a place to drink.',
    'You’ll find the cup in verse 5. The next image here is still waters.'
  ][index];
});
const solution = document.getElementById('solution');
if (solution) solution.hidden = true;

enablePreview('.stages', (_, index) => {
  const scene = document.querySelector('.sprig');
  scene.src = 'assets/garden-' + ['sprout','weaver','mature'][index] + '.svg';
  scene.alt = ['A young sprout','A growing sapling','A mature olive tree'][index];
  document.getElementById('stage').textContent = [
    'Your first sprout breaks through.',
    'Your sapling spreads its branches.',
    'A mature olive tree shelters the garden.'
  ][index];
});
