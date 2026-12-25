export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yhirose',
		repo: 'culebra',
	},
	urls: ['https://github.com/yhirose/culebra/releases/download/v{version}/culebra-windows-x64.zip'],
});
