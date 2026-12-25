export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dontcallmejames',
		repo: 'CodexBar-Windows',
	},
	urls: [
		'https://github.com/dontcallmejames/CodexBar-Windows/releases/download/{github.rawTag}/CodexBar-Windows-{version}-win-x64.installer.exe',
	],
});
