export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hazeliscoding',
		repo: 'prompuff',
	},
	urls: [
		'https://github.com/hazeliscoding/prompuff/releases/download/v{version}/Prompuff-Setup.exe',
	],
});
