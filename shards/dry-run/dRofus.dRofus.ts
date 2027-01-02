export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://deploy.drofus.com/stable/drofus-setup.msi'],
});
