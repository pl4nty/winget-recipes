export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tgstation',
		repo: 'tgstation-server',
		method: 'api-sort',
		tagRegex: /^tgstation-server-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/tgstation/tgstation-server/releases/download/{github.rawTag}/tgstation-server-installer.exe',
	],
});
