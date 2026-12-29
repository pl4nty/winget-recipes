export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://omnitruck.cinc.sh/stable/cinc-workstation/metadata?p=windows&pv=2012r2&m=x86_64',
		path: 'version',
	},
	urls: ['url'],
});
