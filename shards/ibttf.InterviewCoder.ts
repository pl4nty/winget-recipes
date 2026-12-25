export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ibttf',
		repo: 'interview-coder',
	},
	urls: [
		'https://github.com/ibttf/interview-coder/releases/download/{github.rawTag}/Interview.Coder-Windows-{version}.exe',
	],
});
