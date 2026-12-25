export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SandwichFox',
		repo: 'MBCord',
	},
	urls: [
		'https://github.com/SandwichFox/MBCord/releases/download/{github.rawTag}/mbcord-Setup-{version}.exe',
	],
});
