export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nexmoe',
		repo: 'VidBee',
	},
	urls: [
		'https://github.com/nexmoe/VidBee/releases/download/v{version}/vidbee-{version}-setup.exe',
	],
});
