export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://prog.nalle.no/nb/home/ipgui',
		regex: /\/user\/(?<path>[^"' ]+)\/IPGui-(?<version>\d+(?:\.\d+)+)-Setup\.msi/i,
	},
	urls: ['https://prog.nalle.no/user/{captures.path}/IPGui-{version}-Setup.msi'],
});
