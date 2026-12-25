export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tonythethompson',
		repo: 'QuickShell',
	},
	urls: [
		'https://github.com/tonythethompson/QuickShell/releases/download/v{version}/QuickShell-Setup-{version}-x64.exe',
		'https://github.com/tonythethompson/QuickShell/releases/download/v{version}/QuickShell-Setup-{version}-arm64.exe',
	],
});
