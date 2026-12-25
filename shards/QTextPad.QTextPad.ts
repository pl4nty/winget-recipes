export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zrax',
		repo: 'qtextpad',
	},
	urls: [
		'https://github.com/zrax/qtextpad/releases/download/{version}/qtextpad-x64-{version}.exe',
		'https://github.com/zrax/qtextpad/releases/download/{version}/qtextpad-arm64-{version}.exe',
	],
});
