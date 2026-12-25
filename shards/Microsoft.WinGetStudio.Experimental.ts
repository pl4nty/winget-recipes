export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'winget-studio',
	},
	urls: [
		'https://github.com/microsoft/winget-studio/releases/download/v{version}/WinGetStudio_{version}_8wekyb3d8bbwe.msixbundle',
	],
});
