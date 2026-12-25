export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'meirochun',
		repo: 'UUID_CLI',
	},
	version: {
		source: 'file',
	},
	urls: [
		'https://github.com/meirochun/UUID_CLI/releases/download/{github.rawTag}/uuid-windows.exe',
	],
	state: {
		source: 'value',
		value: '{github.rawTag}',
	},
});
