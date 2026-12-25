export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RyanDFIR',
		repo: 'hindsight',
	},
	urls: ['https://github.com/RyanDFIR/hindsight/releases/download/v{version}/hindsight_gui.exe'],
});
