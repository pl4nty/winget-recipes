export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PanteraPolnocy',
		repo: 'Minibee-Viewer',
	},
	urls: [
		'https://github.com/PanteraPolnocy/Minibee-Viewer/releases/download/{version}/windows_Minibee-Viewer_{version}_x64_setup.exe',
		'https://github.com/PanteraPolnocy/Minibee-Viewer/releases/download/{version}/windows_Minibee-Viewer_{version}_x64.msi',
	],
});
