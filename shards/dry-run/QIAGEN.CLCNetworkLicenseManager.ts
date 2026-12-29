export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://resources.qiagenbioinformatics.com/manuals/clcnetworklicensemanager/current/index.php?manual=Introduction.html',
		regex: /\s*Manager\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://download.clcbio.com/clclicsrv/{version}/CLCNetworkLicenseManager_{version|.|_}_64.exe',
	],
});
