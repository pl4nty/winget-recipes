export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mogwai-dev',
		repo: 'CCRHAbsExpandPlugin',
	},
	urls: [
		'https://github.com/mogwai-dev/CCRHAbsExpandPlugin/releases/download/v{version}/CCRHAbsExpandPlugin-x64-setup.exe',
	],
});
