export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://asio4all.org/',
		regex: /"\s*>Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://asio4all.org/downloads/ASIO4ALL_{version|.|_}.exe'],
});
