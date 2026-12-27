export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gz83',
		repo: 'thorium',
		tagRegex: /^M/,
	},
	urls: [
		'https://github.com/gz83/thorium/releases/download/{github.rawTag}/thorium_SSE3_mini_installer.exe',
		'https://github.com/gz83/thorium/releases/download/{github.rawTag}/Thorium_SSE3_{version}.zip',
	],
});
