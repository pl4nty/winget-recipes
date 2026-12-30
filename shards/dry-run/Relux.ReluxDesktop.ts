export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://thelightnet.com/update/updatereluxdesktop.php/?id0=25010000&idCounter=1&arch=x64',
		regex: /versionString\s*=\D*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://reluxnet.relux.com/download/reluxdesktop/{version}/ReluxDesktop_{version}.exe'],
});
