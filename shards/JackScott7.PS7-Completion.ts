export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JackScott7',
		repo: 'PS7-Completion',
	},
	urls: [
		'https://github.com/JackScott7/PS7-Completion/releases/download/v{version}/PS7-Completion-{version}-windows-x64.exe',
	],
});
