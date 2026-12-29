export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mak0t0san',
		repo: 'WinDV2',
	},
	urls: [
		'https://github.com/mak0t0san/WinDV2/releases/download/v{version}/WinDV-{version}-x64-Setup.exe',
		'https://github.com/mak0t0san/WinDV2/releases/download/v{version}/WinDV-{version}-x86-Setup.exe',
	],
});
