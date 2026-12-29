export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://zoom.bimcollab.com/Downloads/UpdatesConfigurationFile.txt',
		regex: /BIMcollab Installer (?<release>\d+\.\d+) build (?<build>\d+)\.exe/i,
	},
	urls: [
		'https://zoom.bimcollab.com/Downloads/BIMcollab%20Installer%20{captures.release}%20build%20{captures.build}.msi',
	],
});
