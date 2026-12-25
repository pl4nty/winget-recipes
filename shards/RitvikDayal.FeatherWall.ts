export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RitvikDayal',
		repo: 'featherwall',
	},
	urls: [
		'https://github.com/RitvikDayal/featherwall/releases/download/v{version}/featherwall-v{version}-win-x64.zip',
	],
});
