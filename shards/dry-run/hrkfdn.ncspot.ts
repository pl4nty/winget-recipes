export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hrkfdn',
		repo: 'ncspot',
	},
	urls: [
		'https://github.com/hrkfdn/ncspot/releases/download/v{version}/ncspot-v{version}-windows-x86_64.zip',
	],
});
