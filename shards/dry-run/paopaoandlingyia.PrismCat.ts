export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'paopaoandlingyia',
		repo: 'PrismCat',
	},
	urls: [
		'https://github.com/paopaoandlingyia/PrismCat/releases/download/v{version}/prismcat-v{version}-windows-amd64.exe',
	],
});
