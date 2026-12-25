export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jackh-sh',
		repo: 'Socially',
	},
	version: '{version|V|}.0',
	urls: [
		'https://github.com/jackh-sh/Socially/releases/download/{github.rawTag}/Socially-Windows_{packageVersion}-amd64.exe',
	],
});
