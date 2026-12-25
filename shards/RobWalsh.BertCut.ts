export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'robgwalsh',
		repo: 'bertcut',
	},
	urls: ['https://github.com/robgwalsh/bertcut/releases/download/v{version}/BertCut-win-Setup.exe'],
});
