export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://releases.hashicorp.com/terraform/',
		regex: /"\/terraform\/(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://releases.hashicorp.com/terraform/{version}/terraform_{version}_windows_386.zip',
		'https://releases.hashicorp.com/terraform/{version}/terraform_{version}_windows_amd64.zip',
	],
});
