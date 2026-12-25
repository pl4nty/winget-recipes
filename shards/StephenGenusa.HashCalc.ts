export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'StephenGenusa',
		repo: 'HashCalc',
	},
	urls: [
		'https://github.com/StephenGenusa/HashCalc/releases/download/{github.rawTag}/HashCalc_x64.zip',
		'https://github.com/StephenGenusa/HashCalc/releases/download/{github.rawTag}/HashCalc_x32.zip',
	],
});
