export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RikkiGibson',
		repo: 'DreamPotato',
	},
	urls: [
		'https://github.com/RikkiGibson/DreamPotato/releases/download/v{version}/DreamPotato-Windows-x64-v{version}.zip',
	],
});
