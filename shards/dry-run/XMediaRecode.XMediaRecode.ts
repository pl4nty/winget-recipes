export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.xmedia-recode.de/en/version.php',
		regex: /\s*Recode\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.xmedia-recode.de/download/XMediaRecode{version|.|}_x64_setup.exe'],
});
