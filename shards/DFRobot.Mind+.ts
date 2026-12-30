export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://mindplus.cc/download.html',
		regex: /(?<link>https:[^"' ]+\/Mind(?:Plus|\+)_Win_V\d+(?:\.\d+)+_RC\d+(?:\.\d+)*\.exe)/,
	},
	version: { source: 'display' },
	urls: ['{captures.link}'],
	state: { source: 'value', value: '{version}' },
});
