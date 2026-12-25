export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Graviton-Code-Editor',
		repo: 'Graviton-App',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/Graviton-Code-Editor/Graviton-App/releases/download/{github.rawTag}/Graviton-Editor_Installer_{version}_win.exe',
	],
});
