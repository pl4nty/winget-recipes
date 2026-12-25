export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://geeks3d.com/furmark/kombustor/downloads/',
		regex: /Kombustor\(v3\) (\d+(?:\.\d+)+) 64-bit/i,
	},
	urls: ['https://ozone3d.net/dl/201507/MSI_Kombustor_Setup_{version}_x64.exe'],
});
