export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dataelement',
		repo: 'dsh-desktop',
	},
	urls: [
		'https://github.com/dataelement/dsh-desktop/releases/download/v{version}/dsh-desktop-windows-x64-setup.exe',
	],
});
