export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PolarGoose',
		repo: 'uchardet-for-Windows',
	},
	urls: [
		'https://github.com/PolarGoose/uchardet-for-Windows/releases/download/{github.rawTag}/uchardet.zip',
	],
});
