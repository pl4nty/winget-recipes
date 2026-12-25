export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://s3.amazonaws.com/ec2-downloads-windows/SSMAgent/latest/VERSION',
		regex: /^\s*(\d+(?:\.\d+)+)\s*$/i,
	},
	urls: [
		'https://s3.amazonaws.com/ec2-downloads-windows/SSMAgent/{version}/windows_amd64/AmazonSSMAgentSetup.exe',
	],
	releaseNotes: {
		source: 'github',
		owner: 'aws',
		repo: 'amazon-ssm-agent',
		tag: '{version}',
	},
});
