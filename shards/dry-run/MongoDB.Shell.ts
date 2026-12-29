export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mongodb.com/try/download/shell',
		regex: /compass\/mongosh-(\d+(?:\.\d+)+)-x64\.msi/i,
	},
	urls: ['https://downloads.mongodb.com/compass/mongosh-{version}-x64.msi'],
});
