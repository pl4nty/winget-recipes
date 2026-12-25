export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chocolatey',
		repo: 'choco',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/chocolatey/choco/releases/download/{github.rawTag}/chocolatey-{version}.0.msi',
	],
});
