export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'anyrayHQ',
		repo: 'install',
		tagRegex: /^connect-v/,
		method: 'api-sort',
	},
	urls: [
		'https://github.com/anyrayHQ/install/releases/download/{github.rawTag}/anyray-connect-windows-x64.exe',
	],
});
