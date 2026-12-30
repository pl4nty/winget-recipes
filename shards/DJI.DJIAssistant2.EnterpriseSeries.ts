// Upstream versions carry a leading "V", and the page only gives it on some file names.
export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.dji.com/downloads/softwares/assistant-dji-2-for-matrice',
		regex: /(?<link>https:[^"'\s<>]+\/DJI%20Assistant%202%20\(Enterprise%20Series\)%20[\d.]+\.exe)/,
	},
	version: { source: 'product' },
	urls: ['{captures.link}'],
	state: { source: 'value', value: '{version}' },
});
