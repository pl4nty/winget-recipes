export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ingitdb',
		repo: 'ingitdb-cli',
	},
	urls: [
		'https://github.com/ingitdb/ingitdb-cli/releases/download/{github.rawTag}/ingitdb_{version}_windows_amd64.zip',
	],
});
