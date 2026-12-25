export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://dl.grasshopper.com/Grasshopper.exe'],
	state: {
		source: 'response-header',
		url: 'https://dl.grasshopper.com/Grasshopper.exe',
		header: 'etag',
	},
	replace: true,
});
