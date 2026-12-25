export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Skills-transfer-hub',
		repo: 'sth-releases',
	},
	urls: [
		'https://github.com/Skills-transfer-hub/sth-releases/releases/download/v{version}/sth-windows-amd64.zip',
	],
});
