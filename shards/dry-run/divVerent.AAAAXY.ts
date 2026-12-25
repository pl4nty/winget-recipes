export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'divVerent',
		repo: 'aaaaxy',
	},
	urls: [
		'https://github.com/divVerent/aaaaxy/releases/download/v{version}/aaaaxy-windows-amd64-v{version}.zip',
	],
});
