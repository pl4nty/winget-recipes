export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mongodb.com/docs/mongocli/stable/',
		regex: /tValueText">(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://fastdl.mongodb.org/mongocli/mongocli_{version}_windows_x86_64.msi'],
});
