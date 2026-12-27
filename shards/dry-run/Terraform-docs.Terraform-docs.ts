export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'terraform-docs',
		repo: 'terraform-docs',
	},
	urls: [
		'https://github.com/terraform-docs/terraform-docs/releases/download/{github.rawTag}/terraform-docs-v{version}-windows-amd64.zip',
		'https://github.com/terraform-docs/terraform-docs/releases/download/{github.rawTag}/terraform-docs-v{version}-windows-arm64.zip',
	],
	version: 'vv{version}',
});
