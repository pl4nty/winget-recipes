export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://releases.hashicorp.com/consul/',
		regex: /="\/consul\/(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://releases.hashicorp.com/consul/{version}/consul_{version}_windows_386.zip',
		'https://releases.hashicorp.com/consul/{version}/consul_{version}_windows_amd64.zip',
	],
});
