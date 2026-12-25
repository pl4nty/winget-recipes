export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.goldwave.com/release.php',
		regex:
			/href="https:\/\/goldwave\.com\/download\.php\?file=gw">\s*<img[^>]*>\s*GoldWave v(\d+\.\d+)<br>/i,
	},
	urls: ['https://goldwave.com/download.php?file=gw'],
});
