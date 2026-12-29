export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://xspl.it/vcam/upd_2024',
		regex: /ProductVersion = ([\d.]+)/i,
	},
	urls: [
		'https://cdn2.xsplit.com/download/vc/{version}/XSplit_VCam_{version}.msi',
		'https://cdn2.xsplit.com/download/vc/{version}/XSplit_VCam_{version}.exe',
	],
});
