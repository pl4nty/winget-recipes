export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PowerShell',
		repo: 'AIShell',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/PowerShell/AIShell/releases/download/v{version}/AIShell-{version}-win-x86.zip',
		'https://github.com/PowerShell/AIShell/releases/download/v{version}/AIShell-{version}-win-x64.zip',
		'https://github.com/PowerShell/AIShell/releases/download/v{version}/AIShell-{version}-win-arm64.zip',
	],
});
