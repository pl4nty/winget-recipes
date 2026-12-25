export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'TeamMate',
		tagRegex: /(?:\+|%2B)Branch\..*$/,
	},
	urls: [
		'https://github.com/microsoft/TeamMate/releases/download/{github.rawTag}/Microsoft.Tools.TeamMate.msi',
	],
});
