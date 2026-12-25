export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'digimezzo',
		repo: 'dopamine',
	},
	urls: [
		'https://github.com/digimezzo/dopamine/releases/download/v{version}/Dopamine-{version}.exe',
	],
});
