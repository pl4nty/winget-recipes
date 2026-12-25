export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ByteNess',
		repo: 'aws-vault',
	},
	urls: [
		'https://github.com/ByteNess/aws-vault/releases/download/v{version}/aws-vault-windows-amd64.exe',
		'https://github.com/ByteNess/aws-vault/releases/download/v{version}/aws-vault-windows-arm64.exe',
	],
});
