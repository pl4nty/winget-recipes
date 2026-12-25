export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Glecun',
		repo: 'soundboard',
	},
	urls: [
		'https://github.com/Glecun/soundboard/releases/download/{github.rawTag}/soundboard-Setup-{version}.exe',
	],
});
