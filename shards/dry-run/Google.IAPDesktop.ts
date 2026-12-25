export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GoogleCloudPlatform',
		repo: 'iap-desktop',
	},
	urls: [
		'https://github.com/GoogleCloudPlatform/iap-desktop/releases/download/{version}/IapDesktop.msi',
	],
});
