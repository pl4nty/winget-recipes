export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ColorCop',
		repo: 'ColorCop',
	},
	urls: ['https://github.com/ColorCop/ColorCop/releases/download/v{version}/colorcop-setup.exe'],
});
