export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://downloads.shearwater.com/cloud_reference.json',
		regex: /"(?<url>https:[^"]+\/ShearwaterCloudInstaller_(?<version>\d+(?:\.\d+)+)\.exe)"/i,
	},
	urls: ['{captures.url}'],
});
