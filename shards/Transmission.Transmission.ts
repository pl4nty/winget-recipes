export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'transmission',
		repo: 'transmission',
	},
	urls: [
		'https://github.com/transmission/transmission/releases/download/{github.rawTag}/transmission-{version}-x86.msi',
		'https://github.com/transmission/transmission/releases/download/{github.rawTag}/transmission-{version}-x64.msi',
	],
});
