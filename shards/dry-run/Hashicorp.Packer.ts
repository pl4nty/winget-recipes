export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://releases.hashicorp.com/packer/',
		regex: /="\/packer\/(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://releases.hashicorp.com/packer/{version}/packer_{version}_windows_386.zip',
		'https://releases.hashicorp.com/packer/{version}/packer_{version}_windows_amd64.zip',
	],
});
