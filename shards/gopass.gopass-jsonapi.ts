export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gopasspw',
		repo: 'gopass-jsonapi',
	},
	urls: [
		'https://github.com/gopasspw/gopass-jsonapi/releases/download/{github.rawTag}/gopass-jsonapi-{version}-windows-amd64.zip',
		'https://github.com/gopasspw/gopass-jsonapi/releases/download/{github.rawTag}/gopass-jsonapi-{version}-windows-arm64.zip',
	],
});
