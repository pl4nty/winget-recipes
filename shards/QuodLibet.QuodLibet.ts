export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'quodlibet',
		repo: 'quodlibet',
		method: 'api-list',
		tagRegex: /^release-/,
	},
	urls: [
		'https://github.com/quodlibet/quodlibet/releases/download/{github.rawTag}/quodlibet-{version}-installer.exe',
	],
});
