export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://raw.githubusercontent.com/aws/aws-cli/v2/CHANGELOG.rst',
		regex: /CHANGELOG\s+=+\s+(\d+\.\d+\.\d+)\s+=+/i,
	},
	urls: [
		'https://awscli.amazonaws.com/AWSCLIV2-{version}.msi',
		'https://awscli.amazonaws.com/AWSCLIV2-User-{version}.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/aws/aws-cli/blob/v2/CHANGELOG.rst',
	},
});
