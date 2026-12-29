function softplicity(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'file',
		},
		urls: [`https://www.coolutils.com/Downloads/${file}.exe`],
		state: {
			source: 'response-header',
			url: `https://www.coolutils.com/Downloads/${file}.exe`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'Softplicity.CoolUtilsMailViewer': softplicity('MailViewer'),
	'Softplicity.CoolUtilsOutlookViewer': softplicity('OutlookViewer'),
	'Softplicity.PDFCombine': softplicity('PDFCombine'),
	'Softplicity.PDFCombinePro': softplicity('PDFCombinePro'),
	'Softplicity.TotalAudioConverter': softplicity('TotalAudioConverter'),
	'Softplicity.TotalCSVConverter': softplicity('TotalCSVConverter'),
	'Softplicity.TotalExcelConverter': softplicity('TotalExcelConverter'),
	'Softplicity.TotalImageConverter': softplicity('TotalImageConverter'),
	'Softplicity.TotalMailConverter': softplicity('TotalMailConverter'),
	'Softplicity.TotalMailConverterPro': softplicity('TotalMailConverterPro'),
	'Softplicity.TotalMovieConverter': softplicity('TotalMovieConverter'),
	'Softplicity.TotalOutlookConverter': softplicity('TotalOutlookConverter'),
	'Softplicity.TotalOutlookConverterPro': softplicity('TotalOutlookConverterPro'),
	'Softplicity.TotalPDFConverter': softplicity('TotalPDFConverter'),
	'Softplicity.TotalThunderbirdConverter': softplicity('TotalThunderbirdConverter'),
	'Softplicity.TotalThunderbirdConverterPro': softplicity('TotalThunderbirdConverterPro'),
	'Softplicity.TotalXMLConverter': softplicity('TotalXMLConverter'),
};
