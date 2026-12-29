export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Source191',
		repo: 'cader',
	},
	urls: [
		'https://github.com/Source191/cader/releases/download/v{version}/cader_{version}_win-x64.zip',
	],
});
