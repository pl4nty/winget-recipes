export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RobertasTa',
		repo: 'diktuokle',
	},
	urls: [
		'https://github.com/RobertasTa/diktuokle/releases/download/v{version}/Diktuokle-{version}-setup.exe',
	],
});
