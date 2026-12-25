export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'darktable-org',
		repo: 'darktable',
		tagRegex: /^release-/,
	},
	urls: [
		'https://github.com/darktable-org/darktable/releases/download/{github.rawTag}/darktable-{version}-win64.exe',
	],
});
