export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DerellLicht',
		repo: 'wbigcalc',
	},
	urls: [
		'https://github.com/DerellLicht/wbigcalc/releases/download/v{version}/WBigCalcV{version}.setup.zip',
	],
});
