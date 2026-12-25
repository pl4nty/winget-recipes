export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RoderickQiu',
		repo: 'wnr',
		tagRegex: /-patch$/,
	},
	urls: [
		'https://github.com/RoderickQiu/wnr/releases/download/{github.rawTag}/wnr-{github.tag}-Setup-x64.exe',
		'https://github.com/RoderickQiu/wnr/releases/download/{github.rawTag}/wnr-{github.tag}-Setup-arm64.exe',
	],
});
