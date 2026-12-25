export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://rii7.com/csbuyscriptor/',
		regex: /href="\/assets\/file\/cb_(?<version>\d+(?:\.\d+)+)\.zip"/i,
	},
	urls: ['https://rii7.com/assets/file/cb_{version}.zip'],
});
