export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RobertasTa',
		repo: 'skaitykle',
	},
	urls: [
		'https://github.com/RobertasTa/skaitykle/releases/download/v{version}/Skaitykle-{version}-setup.exe',
	],
});
