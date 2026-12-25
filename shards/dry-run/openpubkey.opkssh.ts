export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'openpubkey',
		repo: 'opkssh',
	},
	urls: [
		'https://github.com/openpubkey/opkssh/releases/download/v{version}/opkssh-windows-amd64.exe',
	],
});
