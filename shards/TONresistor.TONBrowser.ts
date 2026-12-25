export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TONresistor',
		repo: 'Tonnet-Browser',
	},
	urls: [
		'https://github.com/TONresistor/Tonnet-Browser/releases/download/v{version}/TON-Browser-Setup-{version}.exe',
	],
});
