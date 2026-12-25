export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'joemiller',
		repo: 'vault-token-helper',
	},
	urls: [
		'https://github.com/joemiller/vault-token-helper/releases/download/{github.rawTag}/vault-token-helper_{version}_windows_amd64.exe',
	],
});
