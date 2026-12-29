export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://downloads.softerra.com/adaxes/selfservice/AdaxesSelfServiceClient.msi'],
});
