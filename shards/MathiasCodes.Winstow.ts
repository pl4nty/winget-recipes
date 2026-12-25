export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MathiasCodes',
		repo: 'winstow',
	},
	urls: [
		'https://github.com/MathiasCodes/winstow/releases/download/{github.rawTag}/winstow-v{version}-windows-x64.zip',
	],
});
