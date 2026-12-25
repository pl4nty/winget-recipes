export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jtaoufik',
		repo: 'tiger',
	},
	urls: [
		'https://github.com/jtaoufik/tiger/releases/download/v{version}/Tiger-Setup-{version}-windows-x64.exe',
	],
});
