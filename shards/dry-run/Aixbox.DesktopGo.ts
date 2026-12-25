export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Aixbox',
		repo: 'DesktopGo',
	},
	urls: [
		'https://github.com/Aixbox/DesktopGo/releases/download/v{version}/DesktopGo_{version}_x64-setup.exe',
	],
});
