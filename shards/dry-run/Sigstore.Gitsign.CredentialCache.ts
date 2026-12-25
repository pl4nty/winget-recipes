export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sigstore',
		repo: 'gitsign',
	},
	urls: [
		'https://github.com/sigstore/gitsign/releases/download/v{version}/gitsign-credential-cache_{version}_windows_amd64.exe',
		'https://github.com/sigstore/gitsign/releases/download/v{version}/gitsign-credential-cache_{version}_windows_arm64.exe',
	],
});
