export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'W-Industries-Luke',
		repo: 'sshc',
	},
	urls: [
		'https://github.com/W-Industries-Luke/sshc/releases/download/v{version}/sshc-windows-amd64.exe',
		'https://github.com/W-Industries-Luke/sshc/releases/download/v{version}/sshc-windows-arm64.exe',
	],
});
