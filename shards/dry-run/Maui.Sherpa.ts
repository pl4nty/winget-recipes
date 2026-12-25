export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Redth',
		repo: 'MAUI.Sherpa',
	},
	urls: [
		'https://github.com/Redth/MAUI.Sherpa/releases/download/v{version}/MAUI-Sherpa.Setup.win-x64.exe',
		'https://github.com/Redth/MAUI.Sherpa/releases/download/v{version}/MAUI-Sherpa.Setup.win-arm64.exe',
	],
});
