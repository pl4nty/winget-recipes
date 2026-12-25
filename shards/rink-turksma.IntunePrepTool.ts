export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rink-turksma',
		repo: 'IntunePrepTool',
		tagRegex: /^IntunePrepTool-/,
	},
	urls: [
		'https://github.com/rink-turksma/IntunePrepTool/releases/download/{github.rawTag}/IntunePrepTool-{version}.msi',
	],
});
