export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nuitsjp',
		repo: 'GistGet',
	},
	urls: [
		'https://github.com/nuitsjp/GistGet/releases/download/{github.rawTag}/GistGet-win-x64.zip',
	],
});
