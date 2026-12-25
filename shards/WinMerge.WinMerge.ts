export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WinMerge',
		repo: 'winmerge',
	},
	urls: [
		'https://github.com/WinMerge/winmerge/releases/download/v{version}/WinMerge-{version}-Setup.exe',
		'https://github.com/WinMerge/winmerge/releases/download/v{version}/WinMerge-{version}-x64-PerUser-Setup.exe',
		'https://github.com/WinMerge/winmerge/releases/download/v{version}/WinMerge-{version}-x64-Setup.exe',
		'https://github.com/WinMerge/winmerge/releases/download/v{version}/WinMerge-{version}-ARM64-Setup.exe',
	],
});
