export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://clockify.me/downloads/clockify-setup.msi'],
});
