export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pikcube',
		repo: 'OrangeJuiceModMaker',
	},
	urls: ['https://github.com/pikcube/OrangeJuiceModMaker/releases/download/v{version}/OJSetup.exe'],
});
