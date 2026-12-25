export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TheJonaz',
		repo: 'moraine-backup',
	},
	urls: [
		'https://github.com/TheJonaz/moraine-backup/releases/download/{github.rawTag}/moraine-windows-x86_64.zip',
	],
});
