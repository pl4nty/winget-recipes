function awsCloudHSM(name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://docs.aws.amazon.com/cloudhsm/latest/userguide/latest-releases.html',
			regex: new RegExp(
				String.raw`href="https:\/\/s3\.amazonaws\.com\/cloudhsmv2-software\/CloudHsmClient\/Windows\/${name}-(?<version>\d+(?:\.\d+)+)-(?<release>\d+)\.msi"`,
				'i',
			),
		},
		urls: [
			`https://s3.amazonaws.com/cloudhsmv2-software/CloudHsmClient/Windows/${name}-{version}-{captures.release}.msi`,
		],
		releaseNotes: {
			releaseNotesUrl: 'https://docs.aws.amazon.com/cloudhsm/latest/userguide/client-history.html',
		},
	});
}

export default {
	'Amazon.AWSCloudHSM.JCE': awsCloudHSM('AWSCloudHSMJCE'),
	'Amazon.AWSCloudHSM.KSP': awsCloudHSM('AWSCloudHSMKSP'),
	'Amazon.AWSCloudHSM.PKCS11': awsCloudHSM('AWSCloudHSMPKCS11'),
};
