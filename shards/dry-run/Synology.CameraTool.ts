export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://archive.synology.com/download/Utility/SynologySurveillanceDeviceTool',
		regex: /SynologySurveillanceDeviceTool\/(?<release>\d+(?:\.\d+)+-\d+)/,
	},
	version: { source: 'product' },
	urls: [
		'https://global.synologydownload.com/download/Utility/SynologySurveillanceDeviceTool/{captures.release}/Windows/x86_64/Synology%20Surveillance%20Device%20Tool-{captures.release}.exe',
	],
});
