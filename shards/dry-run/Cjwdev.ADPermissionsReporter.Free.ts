export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://cjwdev-pub.s3.amazonaws.com/AdPermissionsReporter/ADPermissionsReporter.zip',
			nestedInstallerMatches: ['ADPermissionsReporter.exe'],
		},
	],
});
