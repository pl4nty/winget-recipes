export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://download-center.pcon-solutions.com/index.php?rest_route=/wp/v2/posts/1078',
		regex: /Batch Rendering Service ([\d.]+)"/i,
	},
	urls: [
		'https://downloads.pcon-solutions.com/EGR/BatchRenderingService/{version}/egr-brs_{version}_setup.zip',
	],
});
