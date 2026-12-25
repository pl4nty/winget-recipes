export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'processing',
		repo: 'processing4',
		tagRegex: /^processing-1436-/,
	},
	urls: [
		'https://github.com/processing/processing4/releases/download/{github.rawTag}/processing-{version}-windows-x64.msi',
	],
});
