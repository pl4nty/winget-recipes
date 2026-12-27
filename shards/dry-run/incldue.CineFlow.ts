export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'incldue',
		repo: 'CineFlow',
		tagRegex: /^V/,
	},
	urls: [
		'https://github.com/incldue/CineFlow/releases/download/{github.rawTag}/CineFlow-{version}-Setup.exe',
	],
});
