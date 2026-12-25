export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ninja-build',
		repo: 'ninja',
	},
	urls: [
		'https://github.com/ninja-build/ninja/releases/download/v{version}/ninja-win.zip',
		'https://github.com/ninja-build/ninja/releases/download/v{version}/ninja-winarm64.zip',
	],
});
