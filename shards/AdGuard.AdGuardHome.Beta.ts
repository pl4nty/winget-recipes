export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AdguardTeam',
		repo: 'AdGuardHome',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/AdguardTeam/AdGuardHome/releases/download/{github.rawTag}/AdGuardHome_windows_386.zip',
		'https://github.com/AdguardTeam/AdGuardHome/releases/download/{github.rawTag}/AdGuardHome_windows_amd64.zip',
		'https://github.com/AdguardTeam/AdGuardHome/releases/download/{github.rawTag}/AdGuardHome_windows_arm64.zip',
	],
});
