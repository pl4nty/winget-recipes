export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EragonJ',
		repo: 'Kaku',
	},
	urls: [
		'https://github.com/EragonJ/Kaku/releases/download/{github.rawTag}/Kaku-Setup-{version}.exe',
	],
});
