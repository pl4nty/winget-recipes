export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'openrocket',
		repo: 'openrocket',
		tagRegex: /^release-/,
	},
	urls: [
		'https://github.com/openrocket/openrocket/releases/download/{github.rawTag}/OpenRocket-{version}-installer-Windows-x86_64.exe',
	],
});
