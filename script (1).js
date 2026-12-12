const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(opened));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

const copyButton = document.querySelector('#copyIp');
const address = document.querySelector('#serverAddress');
const toast = document.querySelector('#toast');
copyButton.addEventListener('click', async () => {
  const value = address.textContent.trim();
  if (!value || value.includes('УКАЖИ')) {
    toast.textContent = 'Сначала укажи IP сервера в index.html';
  } else {
    try {
      await navigator.clipboard.writeText(value);
      toast.textContent = 'Адрес скопирован';
    } catch {
      toast.textContent = 'Не удалось скопировать адрес';
    }
  }
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
});


const bedrockButton = document.querySelector('#copyBedrock');
const bedrockAddress = document.querySelector('#bedrockAddress');
bedrockButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(bedrockAddress.textContent.trim());
    toast.textContent = 'Bedrock IP и порт скопированы';
  } catch {
    toast.textContent = 'Не удалось скопировать адрес';
  }
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
});
