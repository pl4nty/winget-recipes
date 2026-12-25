export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'StefH',
		repo: 'GitHubReleaseNotes',
	},
	urls: [
		'https://github.com/StefH/GitHubReleaseNotes/releases/download/{version}/GitHubReleaseNotes.zip',
	],
});
