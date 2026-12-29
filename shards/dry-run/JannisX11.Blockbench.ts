export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JannisX11',
		repo: 'blockbench',
	},
	urls: [
		'https://github.com/JannisX11/blockbench/releases/download/v{version}/Blockbench_{version}.exe',
	],
});
