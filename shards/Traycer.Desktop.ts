export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'traycerai',
		repo: 'traycer',
		method: 'api-sort',
		tagRegex: /^desktop-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/traycerai/traycer/releases/download/{github.rawTag}/traycer-desktop-windows-x64.exe',
	],
});
