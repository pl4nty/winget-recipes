export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenRCT2',
		repo: 'OpenRCT2',
	},
	urls: [
		'https://github.com/OpenRCT2/OpenRCT2/releases/download/v{version}/OpenRCT2-v{version}-windows-installer-win32.exe',
		'https://github.com/OpenRCT2/OpenRCT2/releases/download/v{version}/OpenRCT2-v{version}-windows-installer-x64.exe',
		'https://github.com/OpenRCT2/OpenRCT2/releases/download/v{version}/OpenRCT2-v{version}-windows-installer-arm64.exe',
	],
});
