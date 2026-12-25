export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tengolabs',
		repo: 'kbcalc',
	},
	urls: [
		'https://github.com/tengolabs/kbcalc/releases/download/v{version}/kbCalc.Setup.{version}.exe',
	],
});
