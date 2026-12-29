export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.techhit.com/SimplyTag/download.html',
		regex: /SimplyTag(\d+)_setup\.exe/i,
	},
	urls: [
		'https://www.techhit.com/download/SimplyTag{version}_setup.exe',
		'https://www.techhit.com/download/SimplyTag{version}_admin_setup.exe',
	],
});
