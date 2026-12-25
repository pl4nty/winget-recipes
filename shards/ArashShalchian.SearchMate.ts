export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'A-Shalchian',
		repo: 'SearchMate',
	},
	urls: [
		'https://github.com/A-Shalchian/SearchMate/releases/download/{github.rawTag}/SearchMate-Setup-{version}.exe',
	],
});
