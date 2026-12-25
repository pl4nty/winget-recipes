export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'linebender',
		repo: 'resvg',
	},
	urls: [
		'https://github.com/linebender/resvg/releases/download/{github.rawTag}/resvg-win-x86_64.zip',
		'https://github.com/linebender/resvg/releases/download/{github.rawTag}/resvg-win-aarch64.zip',
	],
});
