export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'eksctl-io',
		repo: 'eksctl',
	},
	urls: [
		'https://github.com/eksctl-io/eksctl/releases/download/v{version}/eksctl_Windows_amd64.zip',
		'https://github.com/eksctl-io/eksctl/releases/download/v{version}/eksctl_Windows_arm64.zip',
	],
});
