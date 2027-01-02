export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://launchpad.net/juju',
		regex: /Latest version is (?<version>(?<series>\d+\.\d+)\.\d+)/i,
	},
	urls: [
		'https://launchpad.net/juju/{captures.series}/{version}/+download/juju-setup-{version}.exe',
	],
});
