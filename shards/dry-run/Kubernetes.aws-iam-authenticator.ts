export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kubernetes-sigs',
		repo: 'aws-iam-authenticator',
	},
	urls: [
		'https://github.com/kubernetes-sigs/aws-iam-authenticator/releases/download/v{version}/aws-iam-authenticator_{version}_windows_amd64.exe',
	],
});
