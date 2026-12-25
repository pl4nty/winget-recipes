export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SucharyAPI',
		repo: 'suchary-cli',
	},
	urls: [
		'https://github.com/SucharyAPI/suchary-cli/releases/download/{github.rawTag}/suchar_windows_amd64.zip',
		'https://github.com/SucharyAPI/suchary-cli/releases/download/{github.rawTag}/suchar_windows_arm64.zip',
	],
});
