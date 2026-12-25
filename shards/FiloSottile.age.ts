export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FiloSottile',
		repo: 'age',
	},
	urls: [
		'https://github.com/FiloSottile/age/releases/download/v{version}/age-v{version}-windows-amd64.zip',
		'https://github.com/FiloSottile/age/releases/download/v{version}/age-v{version}-windows-arm64.zip',
	],
});
