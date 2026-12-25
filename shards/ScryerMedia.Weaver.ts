export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'scryer-media',
		repo: 'weaver',
		tagRegex: /^weaver-v/,
	},
	urls: [
		'https://github.com/scryer-media/weaver/releases/download/{github.rawTag}/weaver-windows-x86_64.msi',
		'https://github.com/scryer-media/weaver/releases/download/{github.rawTag}/weaver-windows-arm64.msi',
	],
});
