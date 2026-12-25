export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AstraFoundry',
		repo: 'Arion',
	},
	urls: [
		'https://github.com/AstraFoundry/Arion/releases/download/v{version}/arion-setup-{version}-amd64.exe',
	],
});
