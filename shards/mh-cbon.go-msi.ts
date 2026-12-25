export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mh-cbon',
		repo: 'go-msi',
	},
	urls: [
		'https://github.com/mh-cbon/go-msi/releases/download/{version}/go-msi-386.msi',
		'https://github.com/mh-cbon/go-msi/releases/download/{version}/go-msi-amd64.msi',
	],
});
