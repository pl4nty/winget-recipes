export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Paulanerus',
		repo: 'Okane',
	},
	urls: ['https://github.com/Paulanerus/Okane/releases/download/{github.rawTag}/Okane.exe'],
});
