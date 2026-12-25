export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2launchv2-versions.html',
		regex: /<tr>\s*<td tabindex="-1">(\d+\.\d+\.\d+)<\/td>/i,
	},
	version: '{version}.0',
	urls: [
		{
			url: 'https://s3.amazonaws.com/amazon-ec2launch-v2/windows/amd64/{version}/AmazonEC2Launch.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2launchv2-versions.html',
	},
});
