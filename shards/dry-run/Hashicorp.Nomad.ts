export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://releases.hashicorp.com/nomad/',
		regex: /="\/nomad\/(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://releases.hashicorp.com/nomad/{version}/nomad_{version}_windows_amd64.zip'],
});
