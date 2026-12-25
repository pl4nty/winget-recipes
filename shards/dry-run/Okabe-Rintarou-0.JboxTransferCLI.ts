export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Okabe-Rintarou-0',
		repo: 'JboxTransferCLI',
	},
	urls: [
		'https://github.com/Okabe-Rintarou-0/JboxTransferCLI/releases/download/v{version}/jtrans-v{version}-windows-amd64.zip',
	],
});
