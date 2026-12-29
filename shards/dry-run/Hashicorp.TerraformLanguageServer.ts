export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://releases.hashicorp.com/terraform-ls/',
		regex: /="\/terraform-ls\/(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://releases.hashicorp.com/terraform-ls/{version}/terraform-ls_{version}_windows_amd64.zip',
		'https://releases.hashicorp.com/terraform-ls/{version}/terraform-ls_{version}_windows_386.zip',
	],
});
