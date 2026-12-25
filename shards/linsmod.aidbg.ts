export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'linsmod',
		repo: 'aidbg',
	},
	urls: [
		'https://github.com/linsmod/aidbg/releases/download/{github.rawTag}/aidbg-x64-v{version}.zip',
	],
});
