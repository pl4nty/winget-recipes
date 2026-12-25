export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bruhov',
		repo: 'WinThumbsPreloader',
	},
	urls: [
		'https://github.com/bruhov/WinThumbsPreloader/releases/download/{github.rawTag}/WinThumbsPreloader-{version}-setup.exe',
	],
});
