export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'argoproj-labs',
		repo: 'gitops-promoter',
	},
	urls: [
		'https://github.com/argoproj-labs/gitops-promoter/releases/download/v{version}/gitops-promoter_Windows_arm64.zip',
		'https://github.com/argoproj-labs/gitops-promoter/releases/download/v{version}/gitops-promoter_Windows_x86_64.zip',
	],
});
