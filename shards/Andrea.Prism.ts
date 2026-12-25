export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NuggiDev',
		repo: 'Prism',
	},
	urls: ['https://github.com/NuggiDev/Prism/releases/download/{github.rawTag}/windows-prism.exe'],
});
