export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stepmania',
		repo: 'stepmania',
	},
	urls: [
		'https://github.com/stepmania/stepmania/releases/download/v{version}/StepMania-{version}-win32.exe',
	],
});
