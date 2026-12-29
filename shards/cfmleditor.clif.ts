export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cfmleditor',
		repo: 'clif',
	},
	urls: [
		'https://github.com/cfmleditor/clif/releases/download/v{version}/clif-windows-amd64.zip',
	],
});
