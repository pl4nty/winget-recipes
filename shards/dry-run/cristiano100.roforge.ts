export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cristiano100',
		repo: 'roforge',
	},
	urls: ['https://github.com/cristiano100/roforge/releases/download/v{version}/Roforge.exe'],
});
