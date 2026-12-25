export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'iamprincejkc',
		repo: 'Notchpoint',
	},
	urls: [
		'https://github.com/iamprincejkc/Notchpoint/releases/download/{github.rawTag}/NotchpointSetup-{version}.exe',
	],
});
