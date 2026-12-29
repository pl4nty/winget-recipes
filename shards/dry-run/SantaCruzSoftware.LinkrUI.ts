export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://cdn.linkrui.com/installers/current/windows/universal/LinkrUI.zip'],
});
