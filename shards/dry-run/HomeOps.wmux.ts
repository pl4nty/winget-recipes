export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shoji-labs',
		repo: 'wmux',
		method: 'api-sort',
	},
	urls: [
		'https://github.com/shoji-labs/wmux/releases/download/{github.rawTag}/wmux-{version}-arm64.zip',
		'https://github.com/shoji-labs/wmux/releases/download/{github.rawTag}/wmux-{version}-x64.zip',
	],
});
