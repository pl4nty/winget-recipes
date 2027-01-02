export default defineShard({
	strategy: 'page-match',
	version: { source: 'product' },
	pageMatch: {
		url: 'https://starface.com/en/solutions/white-label/',
		regex: /(?<url>[^"'\s<>]*TeamSIP[\d._-]+go_[\d._-]+\.exe)/i,
	},
	urls: ['{captures.url}'],
	state: { source: 'value', value: '{version}' },
});
