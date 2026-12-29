export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.techhit.com/SendAware/download.html',
		regex: /SendAware(\d+)_setup\.exe/i,
	},
	urls: [
		'https://www.techhit.com/download/SendAware{version}_setup.exe',
		'https://www.techhit.com/download/SendAware{version}_admin_setup.exe',
	],
});
