export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Open-Shell',
		repo: 'Open-Shell-Menu',
	},
	urls: [
		'https://github.com/Open-Shell/Open-Shell-Menu/releases/download/v{version}/OpenShellSetup_{version|.|_}.exe',
	],
});
