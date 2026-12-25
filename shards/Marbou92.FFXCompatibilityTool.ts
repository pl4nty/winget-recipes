export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'marbou92',
		repo: 'FFX-Compatibility-Tool',
	},
	urls: [
		'https://github.com/marbou92/FFX-Compatibility-Tool/releases/download/v{version}/FFXCompatibilityTool-{version}.exe',
	],
});
