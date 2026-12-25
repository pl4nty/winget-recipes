export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ExitStatus',
		repo: 'DiskSpaceMonitor',
	},
	urls: [
		'https://github.com/ExitStatus/DiskSpaceMonitor/releases/download/v{version}/DiskSpaceMonitor-{version}-win-x64-selfcontained.exe',
		'https://github.com/ExitStatus/DiskSpaceMonitor/releases/download/v{version}/DiskSpaceMonitor-{version}-win-arm64-selfcontained.exe',
	],
});
