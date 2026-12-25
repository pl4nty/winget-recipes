export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Huerte',
		repo: 'GitGo',
	},
	urls: ['https://github.com/Huerte/GitGo/releases/download/{github.rawTag}/gitgo.exe'],
});
