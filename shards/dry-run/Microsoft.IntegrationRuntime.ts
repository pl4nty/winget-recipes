export default defineShard({
	strategy: 'ms-download-center',
	msDownloadCenter: {
		id: '39717',
		regex: /IntegrationRuntime_(\d+(?:\.\d+)+)\.msi/i,
	},
});
