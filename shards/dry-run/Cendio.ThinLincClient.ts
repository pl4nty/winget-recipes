export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.cendio.com/thinlinc/download/',
		regex: /clients\/tl-(\d+(?:\.\d+)+)-client-windows\.exe/i,
	},
	urls: ['https://www.cendio.com/downloads/clients/tl-{version}-client-windows.exe'],
});
