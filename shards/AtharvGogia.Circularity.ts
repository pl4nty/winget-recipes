export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AtharvGogia',
		repo: 'Circularity-for-Windows',
	},
	urls: [
		'https://github.com/AtharvGogia/Circularity-for-Windows/releases/download/v{version}/winget-CircularitySetup-{version}.exe',
	],
});
