export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://drhell.web.fc2.com/pocket/index.html',
		regex: /pk201_(?<version>\d+)\.zip/i,
	},
	urls: ['https://drhell.web.fc2.com/pocket/pk201_{version}.zip'],
});
