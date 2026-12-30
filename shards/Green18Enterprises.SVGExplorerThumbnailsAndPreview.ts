export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://explorerpreview.com/svg',
		regex: /"softwareVersion":"(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://explorerpreview.com/download/SVG-Explorer-Thumbnails-and-Preview-{version}.msi'],
});
