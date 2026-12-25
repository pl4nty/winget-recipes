export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'digimezzo',
		repo: 'knowte',
	},
	urls: [
		'https://github.com/digimezzo/knowte/releases/download/{github.rawTag}/Knowte-{version}.exe',
	],
});
