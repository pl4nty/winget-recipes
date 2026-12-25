export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Kirill638849776',
		repo: 'catai',
		method: 'api-sort',
	},
	urls: [
		'https://github.com/Kirill638849776/catai/releases/download/{github.rawTag}/catai_setup.exe',
	],
});
