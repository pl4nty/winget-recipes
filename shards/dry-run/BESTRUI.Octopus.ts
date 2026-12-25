export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bestruirui',
		repo: 'octopus',
	},
	urls: [
		'https://github.com/bestruirui/octopus/releases/download/v{version}/octopus-windows-amd64.zip',
	],
});
