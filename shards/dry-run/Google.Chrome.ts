export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://dl.google.com/dl/chrome/install/googlechromestandaloneenterprise.msi',
		'https://dl.google.com/dl/chrome/install/googlechromestandaloneenterprise64.msi',
		'https://dl.google.com/dl/chrome/install/googlechromestandaloneenterprise_arm64.msi',
	],
});
