export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GJessurun',
		repo: 'KronoJ',
	},
	urls: [
		'https://github.com/GJessurun/KronoJ/releases/download/v{version}/KronoJ-v{version}-windows-x64-webview-offline-setup.exe',
	],
});
