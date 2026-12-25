export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'hmne',
		file: 'nisedit{version}.exe',
	},
	urls: [
		{
			url: 'https://sourceforge.net/projects/hmne/files/HM%20NIS%20Edit/{version}/nisedit{version}.exe/download',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
