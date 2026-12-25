export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aria2',
		repo: 'aria2',
		tagRegex: /^release-/,
	},
	urls: [
		'https://github.com/aria2/aria2/releases/download/{github.rawTag}/aria2-{version}-win-32bit-build1.zip',
		'https://github.com/aria2/aria2/releases/download/{github.rawTag}/aria2-{version}-win-64bit-build1.zip',
	],
});
