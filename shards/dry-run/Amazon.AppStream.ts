export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://clients.amazonappstream.com/installers/windows/latest/AmazonWorkSpacesApplicationsClientSetup.msi',
	],
});
