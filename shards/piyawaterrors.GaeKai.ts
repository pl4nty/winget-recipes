export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'piyawaterrors',
		repo: 'GaeKai',
	},
	urls: [
		'https://github.com/piyawaterrors/GaeKai/releases/download/v{version}/GaeKai-Setup.exe',
	],
});
