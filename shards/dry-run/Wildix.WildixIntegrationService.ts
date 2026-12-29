export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://files.wildix.com/integrations/win/wiservice/WIService.msi'],
});
