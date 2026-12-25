export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Paving-Base',
		repo: 'WSA-Tools',
	},
	urls: [
		'https://github.com/Paving-Base/WSA-Tools/releases/download/{github.rawTag}/WSATools.Installer_{version}.0_x64.msi',
	],
});
