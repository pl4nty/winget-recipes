export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'flybywiresim',
		repo: 'installer',
	},
	urls: [
		'https://github.com/flybywiresim/installer/releases/download/v{version}/FlyByWire-Installer-{version}-x64.exe',
	],
});
