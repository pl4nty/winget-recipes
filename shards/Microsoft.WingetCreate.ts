export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'winget-create',
	},
	urls: [
		'https://github.com/microsoft/winget-create/releases/download/v{version}/Microsoft.WindowsPackageManagerManifestCreator_{version}_8wekyb3d8bbwe.msixbundle',
		'https://github.com/microsoft/winget-create/releases/download/v{version}/wingetcreate.exe',
	],
});
