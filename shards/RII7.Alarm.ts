export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://rii7.com/alarm/',
		regex: /\/assets\/file\/al_(?<version>\d+(?:\.\d+)+)\.zip/i,
	},
	urls: ['https://rii7.com/assets/file/al_{version}.zip'],
});
