export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Kilo-Org',
		repo: 'kilocode',
	},
	urls: [
		'https://github.com/Kilo-Org/kilocode/releases/download/v{version}/kilo-windows-x64-baseline.zip',
	],
});
