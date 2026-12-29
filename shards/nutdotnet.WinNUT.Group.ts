export default {
	'nutdotnet.WinNUT': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'nutdotnet',
			repo: 'WinNUT-Client',
		},
		urls: [
			'https://github.com/nutdotnet/WinNUT-Client/releases/download/v{version}/_WinNUT-Client-v{version}-NoInstaller.zip',
			'https://github.com/nutdotnet/WinNUT-Client/releases/download/v{version}/WinNUT-Setup.msi',
		],
	}),
	'nutdotnet.WinNUT.Prerelease': defineShard({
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
	}),
};
