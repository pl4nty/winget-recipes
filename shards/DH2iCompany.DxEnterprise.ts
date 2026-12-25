export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://clients.dh2i.com/getdxe/'],
	state: {
		source: 'response-header',
		url: 'https://clients.dh2i.com/getdxe/',
		header: 'content-disposition',
	},
});
