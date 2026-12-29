export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://cdn.ego.app/setup/windows/x64/egoliteSetup.exe'],
});
