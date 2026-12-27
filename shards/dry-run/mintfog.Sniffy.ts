export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mintfog',
		repo: 'sniffy',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/mintfog/sniffy/releases/download/v{version}/sniffy-desktop-windows-amd64-installer.exe',
	],
});
