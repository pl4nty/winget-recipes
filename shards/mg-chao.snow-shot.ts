export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mg-chao',
		repo: 'snow-shot',
		tagRegex: /_snow-shot$/,
	},
	urls: [
		'https://github.com/mg-chao/snow-shot/releases/download/{github.rawTag}/snow-shot-{version}-windows-x64-offline.exe',
		'https://github.com/mg-chao/snow-shot/releases/download/{github.rawTag}/snow-shot-{version}-windows-arm64-offline.exe',
	],
});
