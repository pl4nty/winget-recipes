export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tatsh',
		repo: 'bpmdetect',
	},
	urls: [
		'https://github.com/Tatsh/bpmdetect/releases/download/v{version}/bpmdetect-{version}-win64-Release.exe',
	],
});
