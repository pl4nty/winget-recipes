export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aaravmaloo',
		repo: 'blob',
	},
	urls: ['https://github.com/aaravmaloo/blob/releases/download/v{version}/blob-windows-amd64.zip'],
});
