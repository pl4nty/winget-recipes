export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ProductOfAmerica',
		repo: 'cairn',
	},
	urls: [
		'https://github.com/ProductOfAmerica/cairn/releases/download/v{version}/cairn_{version}_windows_amd64.zip',
	],
});
