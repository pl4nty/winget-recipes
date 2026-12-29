export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://releases.hashicorp.com/vagrant/',
		regex: /="\/vagrant\/(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://releases.hashicorp.com/vagrant/{version}/vagrant_{version}_windows_i686.msi',
		'https://releases.hashicorp.com/vagrant/{version}/vagrant_{version}_windows_amd64.msi',
	],
});
