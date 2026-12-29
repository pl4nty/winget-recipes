export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.techhit.com/ezdetach/download.html',
		regex: /EZDetach(\d+)_setup\.exe/i,
	},
	urls: [
		'https://www.techhit.com/download/EZDetach{version}_setup.exe',
		'https://www.techhit.com/download/EZDetach{version}_admin_setup.exe',
	],
});
