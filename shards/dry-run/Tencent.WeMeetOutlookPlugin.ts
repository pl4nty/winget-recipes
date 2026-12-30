export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://meeting.tencent.com/web-service/query-download-info?q=[{"package-type":"outlook","channel":"0300000000","platform":"windows"}]&nonce=AAAAAAAAAAAAAAAA',
		path: 'info-list.0.version',
	},
	urls: ['info-list.0.url'],
});
