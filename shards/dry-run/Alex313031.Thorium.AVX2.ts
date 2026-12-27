export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gz83',
		repo: 'thorium',
		method: 'api-list',
		tagRegex: /^M(?=\d)/,
		perPage: 100,
	},
	urls: [
		'https://github.com/gz83/thorium/releases/download/{github.rawTag}/thorium_AVX2_mini_installer.exe',
	],
});
