export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://dl.razerzone.com/drivers/Synapse4/RazerSynapseInstaller.exe'],
	state: {
		source: 'response-header',
		url: 'https://dl.razerzone.com/drivers/Synapse4/RazerSynapseInstaller.exe',
		header: 'etag',
	},
	replace: true,
});
