export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://memory.timelyapp.com/updates/check/windows',
		path: 'version',
	},
	urls: ['https://memory.timelyapp.com/download/windows/{version}'],
});
