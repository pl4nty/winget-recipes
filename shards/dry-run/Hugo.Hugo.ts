export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gohugoio',
		repo: 'hugo',
	},
	urls: [
		'https://github.com/gohugoio/hugo/releases/download/v{version}/hugo_{version}_windows-amd64.zip',
		'https://github.com/gohugoio/hugo/releases/download/v{version}/hugo_{version}_windows-arm64.zip',
	],
});
