export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PolarGoose',
		repo: 'Ragel-for-Windows',
		tagRegex: /^ragel-/,
	},
	urls: [
		'https://github.com/PolarGoose/Ragel-for-Windows/releases/download/{github.rawTag}/Ragel.zip',
	],
});
