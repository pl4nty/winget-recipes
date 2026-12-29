export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.techhit.com/SimplyFile/download.html',
		regex: /SimplyFile(\d+)_setup\.exe/i,
	},
	urls: [
		'https://www.techhit.com/download/SimplyFile{version}_setup.exe',
		'https://www.techhit.com/download/SimplyFile{version}_admin_setup.exe',
	],
});
