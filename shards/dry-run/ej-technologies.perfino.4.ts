export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ej-technologies.com/feeds/perfino',
		regex: /\s*Release\s*(4(?:\.\d+)+)/i,
	},
	urls: ['https://download.ej-technologies.com/perfino/perfino_windows_{version|.|_}.exe'],
});
