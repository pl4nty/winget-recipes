export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Nebur692',
		repo: 'meshcentral-windows-client',
	},
	urls: [
		'https://github.com/Nebur692/meshcentral-windows-client/releases/download/v{version}/MeshCentralClient-Setup.exe',
	],
});
