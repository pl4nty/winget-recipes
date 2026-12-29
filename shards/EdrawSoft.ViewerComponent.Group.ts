function viewerComponent(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [`https://www.edrawsoft.com/download/${file}.exe`],
		state: {
			source: 'response-header',
			url: `https://www.edrawsoft.com/download/${file}.exe`,
			header: 'last-modified',
		},
		replace: true,
	});
}

export default {
	'EdrawSoft.ViewerComponent.Diagram': viewerComponent('EDBoardSetup'),
	'EdrawSoft.ViewerComponent.Excel': viewerComponent('EDExcelSetup'),
	'EdrawSoft.ViewerComponent.Office': viewerComponent('EDOfficeSetup'),
	'EdrawSoft.ViewerComponent.PDF': viewerComponent('PDFViewerSetup'),
	'EdrawSoft.ViewerComponent.Word': viewerComponent('EDWordSetup'),
};
