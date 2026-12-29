export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://dl.google.com/dl/chrome/install/beta/googlechromebetastandaloneenterprise.msi',
		'https://dl.google.com/dl/chrome/install/beta/googlechromebetastandaloneenterprise64.msi',
		'https://dl.google.com/dl/chrome/install/beta/googlechromebetastandaloneenterprise_arm64.msi',
	],
});
