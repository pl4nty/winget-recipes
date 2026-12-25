export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'giosali',
		repo: 'reginald',
	},
	urls: [
		'https://github.com/giosali/reginald/releases/download/{github.rawTag}/Reginald-{version}.msi',
	],
});
