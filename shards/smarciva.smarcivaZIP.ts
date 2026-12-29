export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'comnote-max',
		repo: 'maocivaZIP',
	},
	urls: [
		'https://github.com/comnote-max/maocivaZIP/releases/download/v{version}/smarcivaZIP-{version}-setup-x64.exe',
		'https://github.com/comnote-max/maocivaZIP/releases/download/v{version}/smarcivaZIP-{version}-setup-arm64.exe',
	],
});
