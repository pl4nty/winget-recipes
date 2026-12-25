export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oleg-shilo',
		repo: 'win-sudo',
	},
	urls: [
		'https://github.com/oleg-shilo/win-sudo/releases/download/{github.rawTag}/sudo.{github.rawTag}.zip',
	],
});
