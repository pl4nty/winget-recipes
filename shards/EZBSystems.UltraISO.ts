export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ultraiso.com/download.html',
		regex: /UltraISO (?<version>\d+)\.(?<minor>\d+)\.(?<patch>\d+)\.\d+ released/i,
	},
	version: '{version}.{captures.minor}{captures.patch}',
	urls: ['https://www.ultraiso.com/uiso9_pe.exe'],
	replace: true,
});
