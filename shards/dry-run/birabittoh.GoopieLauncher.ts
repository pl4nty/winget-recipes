export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'birabittoh',
		repo: 'GoopieLauncher',
	},
	urls: [
		'https://github.com/birabittoh/GoopieLauncher/releases/download/v{version}/Goopie-Launcher-windows-x86_64-setup.exe',
		'https://github.com/birabittoh/GoopieLauncher/releases/download/v{version}/Goopie-Launcher-windows-x86_64.msi',
	],
});
