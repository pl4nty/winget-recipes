export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://cjwdev-pub.s3.amazonaws.com/ServicePermissionsReporter/ServicePermissionsReporter.zip',
			nestedInstallerMatches: ['ServicePermissionsReporter.exe'],
		},
	],
});
