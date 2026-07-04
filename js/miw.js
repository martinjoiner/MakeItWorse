
const head = document.getElementsByTagName('head')[0];
const cssLink = document.createElement('link');
cssLink.setAttribute('href', chrome.runtime.getURL('../css/crap.css'));
cssLink.setAttribute('rel','stylesheet');
head.appendChild(cssLink);

const h1s = document.querySelectorAll('h1');
h1s.forEach((h1) => {
	h1.className = 'totally_excellent';
	let innerHTML = h1.innerHTML;
	innerHTML = innerHTML.replace(/<[^<>]*>/g,''); // Strip out any internal tags
	innerHTML = innerHTML.replace('o','<i class="inlineglobe"></i>');
	h1.innerHTML = '<marquee>'+innerHTML+'</marquee>';
})

const adScripts = document.querySelectorAll('script[src*=doubleclick]');
adScripts.forEach((adScript) => adScript.removeAttribute('src'))

const ads = document.querySelectorAll('div[id^=google_ads]');
ads.forEach((ad) => {
	ad.style.width = '0';
	ad.style.height = '0';
})

const selectors = ['input', 'textarea', 'table']
selectors.forEach((selector) => {
	const elems = document.querySelectorAll(selector)
	elems.forEach((e) => e.className += ' totally_excellent wicked_cool')
})
