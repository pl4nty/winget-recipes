export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Alteka',
		repo: 'Kards',
	},
	urls: [
		'https://github.com/Alteka/Kards/releases/download/{github.rawTag}/Kards-{version}-windows-x64.exe',
	],
});
