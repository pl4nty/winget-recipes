export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nutdotnet',
		repo: 'WinNUT-Client',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/nutdotnet/WinNUT-Client/releases/download/{github.rawTag}/_WinNUT-Client-NoInstall-{version}.zip',
		'https://github.com/nutdotnet/WinNUT-Client/releases/download/{github.rawTag}/WinNUT_Setup.msi',
	],
});
