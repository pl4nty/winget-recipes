export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://docs.knime.com/ap/latest/changelogs/5.8/',
		regex: /\s*on\s*AP\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://download.knime.com/analytics-platform/win/KNIME%20{version}%20Installer%20(64bit).exe',
	],
});
