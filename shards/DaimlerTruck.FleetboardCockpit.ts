export default defineShard({
	strategy: 'page-match',
	version: { source: 'product' },
	pageMatch: {
		url: 'https://www.fleetboard.info/digital-solutions/fleetboard-cockpit/cockpit-releases/',
		regex: /(?<url>[^"'\s<>]*setup_fleetboard_[\d._-]+\.exe)/i,
	},
	urls: ['{captures.url}'],
	state: { source: 'value', value: '{version}' },
});
