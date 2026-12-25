export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oleg-shilo',
		repo: 'multiclip',
	},
	urls: [
		'https://github.com/oleg-shilo/multiclip/releases/download/{github.rawTag}/multiclip.{github.rawTag}.zip',
	],
});
