export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Orvid',
		repo: 'Champollion',
	},
	urls: [
		'https://github.com/Orvid/Champollion/releases/download/{github.rawTag}/Champollion.{github.rawTag}.zip',
	],
});
