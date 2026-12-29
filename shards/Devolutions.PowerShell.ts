export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Devolutions',
		repo: 'pwsh-distro',
	},
	urls: [
		'https://github.com/Devolutions/pwsh-distro/releases/download/v{version}/Devolutions.PowerShell-{version}-win-x64.msi',
		'https://github.com/Devolutions/pwsh-distro/releases/download/v{version}/Devolutions.PowerShell-{version}-win-arm64.msi',
	],
});
