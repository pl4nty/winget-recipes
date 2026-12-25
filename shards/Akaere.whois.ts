export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Akaere-NetWorks',
		repo: 'whois',
	},
	urls: [
		{
			url: 'https://github.com/Akaere-NetWorks/whois/releases/download/{github.rawTag}/whois-cli-windows-2022.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/Akaere-NetWorks/whois/releases/download/{github.rawTag}/whois-cli-windows-11-arm.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
