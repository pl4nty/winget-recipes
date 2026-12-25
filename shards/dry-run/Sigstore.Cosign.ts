export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sigstore',
		repo: 'cosign',
	},
	urls: [
		'https://github.com/sigstore/cosign/releases/download/v{version}/cosign-windows-amd64.exe',
	],
});
