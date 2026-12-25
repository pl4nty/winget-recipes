export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ganksoft',
		repo: 'nanopad',
	},
	urls: [
		'https://github.com/ganksoft/nanopad/releases/download/v{version}/Nanopad-{version}-x64.zip',
		'https://github.com/ganksoft/nanopad/releases/download/v{version}/Nanopad-{version}-arm64.zip',
	],
});
