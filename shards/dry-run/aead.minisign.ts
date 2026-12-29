export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aead',
		repo: 'minisign',
	},
	urls: [
		'https://github.com/aead/minisign/releases/download/v{version}/minisign-windows-amd64.zip',
	],
});
