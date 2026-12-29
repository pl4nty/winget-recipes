export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://voovmeeting.com/web-service/query-download-info?q=[{"package-type":"app","channel":"1410000197","platform":"windows","decorators":["intl"]}]&nonce=AAAAAAAAAAAAAAAA',
		path: 'info-list.0.version',
	},
	urls: ['info-list.0.url'],
});
