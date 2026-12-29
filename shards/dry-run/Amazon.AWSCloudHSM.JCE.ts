export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://docs.aws.amazon.com/cloudhsm/latest/userguide/latest-releases.html',
		regex:
			/href="https:\/\/s3\.amazonaws\.com\/cloudhsmv2-software\/CloudHsmClient\/Windows\/AWSCloudHSMJCE-(?<version>\d+(?:\.\d+)+)-(?<release>\d+)\.msi"/i,
	},
	urls: [
		'https://s3.amazonaws.com/cloudhsmv2-software/CloudHsmClient/Windows/AWSCloudHSMJCE-{version}-{captures.release}.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://docs.aws.amazon.com/cloudhsm/latest/userguide/client-history.html',
	},
});
