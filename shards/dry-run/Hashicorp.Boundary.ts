export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://releases.hashicorp.com/boundary/',
		regex: /\.\d+\.\d+\/">boundary_(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://releases.hashicorp.com/boundary/{version}/boundary_{version}_windows_386.zip',
		'https://releases.hashicorp.com/boundary/{version}/boundary_{version}_windows_amd64.zip',
	],
});
