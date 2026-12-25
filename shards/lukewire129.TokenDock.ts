export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lukewire129',
		repo: 'TokenDock',
	},
	urls: [
		'https://github.com/lukewire129/TokenDock/releases/download/{github.rawTag}/TokenDockSetup-v{version}-win-x64.exe',
	],
});
