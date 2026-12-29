export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cad.glodon.com/update/version/info/cadpc',
		regex: /CADReaderPc_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://yuntu-f.kuaicad.com/app/CADReaderPc_{version}.exe'],
});
