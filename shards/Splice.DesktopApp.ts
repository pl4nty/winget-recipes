export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://desktop.splice.com/conveyor/stable/metadata.properties',
		regex:
			/(?:^|\n)app\.version=(?<file>\d+(?:\.\d+)+)[\s\S]*?\napp\.windows\.manifests\.version-quad=(?<version>\d+(?:\.\d+){3})/i,
	},
	urls: [
		'https://desktop.splice.com/conveyor/stable/splice-{captures.file}.x64.msix',
		'https://desktop.splice.com/conveyor/stable/splice-{captures.file}-windows-amd64.zip',
	],
});
