export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'winget-cli',
	},
	urls: [
		'https://github.com/microsoft/winget-cli/releases/download/v{version}/Microsoft.DesktopAppInstaller_8wekyb3d8bbwe.msixbundle',
	],
});
