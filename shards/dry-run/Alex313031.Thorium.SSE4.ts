export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gz83',
		repo: 'thorium',
		tagRegex: /^M/,
	},
	urls: [
		'https://github.com/gz83/thorium/releases/download/{github.rawTag}/thorium_SSE4_mini_installer.exe',
	],
});
