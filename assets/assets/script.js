document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('redirectInput');
  const generateBtn = document.getElementById('generateBtn');
  const outputSection = document.getElementById('outputSection');
  const preview = document.getElementById('previewOutput');
  const discord = document.getElementById('discordOutput');
  const copyBtn = document.getElementById('copyBtn');
  const shortenerBtns = document.querySelectorAll('.shortener');

  let selectedService = 'isgd';

  shortenerBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      shortenerBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedService = btn.getAttribute('data-service');
    });
  });

  generateBtn.addEventListener('click', async () => {
    const url = input.value.trim();
    if (!url.startsWith('http')) return alert('Enter a valid URL.');

    let shortURL = '';
    try {
      if (selectedService === 'isgd') {
        const res = await fetch(`https://is.gd/create.php?format=simple&url=${encodeURIComponent(url)}`);
        shortURL = await res.text();
      } else if (selectedService === 'tinyurl') {
        const res = await fetch(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(url)}`);
        shortURL = await res.text();
      }
    } catch {
      return alert('Error shortening URL.');
    }

    preview.textContent = url;
    discord.textContent = `[${url}](<${shortURL}>)`;
    outputSection.classList.remove('hidden');
  });

  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(discord.textContent);
    copyBtn.textContent = '✅ Copied!';
    setTimeout(() => (copyBtn.textContent = '📋 Copy'), 1500);
  });
});
