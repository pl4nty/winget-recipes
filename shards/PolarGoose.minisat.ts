export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PolarGoose',
		repo: 'minisat-for-Windows',
		tagRegex: /(?:\.0)*-master-[0-9a-f]+$/,
	},
	urls: [
		'https://github.com/PolarGoose/minisat-for-Windows/releases/download/{github.rawTag}/minisat.zip',
	],
});
