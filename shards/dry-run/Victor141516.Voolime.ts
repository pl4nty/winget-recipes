export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'victor141516',
		repo: 'voolime',
	},
	urls: ['https://github.com/victor141516/voolime/releases/download/v{version}/Voolime.exe'],
});
