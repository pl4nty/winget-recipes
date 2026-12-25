export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fifty-six',
		repo: 'Scarab',
	},
	urls: ['https://github.com/fifty-six/Scarab/releases/download/{github.rawTag}/windows.zip'],
});
