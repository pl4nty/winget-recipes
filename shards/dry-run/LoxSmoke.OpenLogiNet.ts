export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'loxsmoke',
		repo: 'openlogi-net',
	},
	urls: [
		'https://github.com/loxsmoke/openlogi-net/releases/download/v{version}/OpenLogi.net-{version}-setup.exe',
	],
});
