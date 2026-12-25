export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pulumi',
		repo: 'pulumi-winget',
	},
	urls: [
		'https://github.com/pulumi/pulumi-winget/releases/download/v{version}/pulumi-{version}-windows-x64.msi',
		'https://github.com/pulumi/pulumi-winget/releases/download/v{version}/pulumi-{version}-windows-arm64.msi',
	],
});
