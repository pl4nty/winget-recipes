export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://renderdoc.org/builds',
		regex:
			/href="https:\/\/renderdoc\.org\/stable\/(\d+(?:\.\d+)+)\/RenderDoc_\d+(?:\.\d+)+_64\.msi"/i,
	},
	version: '{version}.0',
	urls: [
		'https://renderdoc.org/stable/{version}/RenderDoc_{version}_32.msi',
		'https://renderdoc.org/stable/{version}/RenderDoc_{version}_64.msi',
	],
});
