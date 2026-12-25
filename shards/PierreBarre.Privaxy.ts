export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Barre',
		repo: 'privaxy',
	},
	urls: [
		'https://github.com/Barre/privaxy/releases/download/{github.rawTag}/Privaxy_{version}_x64_en-US.msi',
	],
});
