export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://dl.google.com/dl/chrome/install/dev/googlechromedevstandaloneenterprise.msi',
		'https://dl.google.com/dl/chrome/install/dev/googlechromedevstandaloneenterprise64.msi',
	],
});
