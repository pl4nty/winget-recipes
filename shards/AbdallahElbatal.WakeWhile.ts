export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'batalelo',
		repo: 'WakeWhile',
	},
	urls: [
		'https://github.com/batalelo/WakeWhile/releases/download/{github.rawTag}/WakeWhile-{version}-windows-x64.exe',
	],
});
