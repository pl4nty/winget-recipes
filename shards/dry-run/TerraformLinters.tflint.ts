export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'terraform-linters',
		repo: 'tflint',
	},
	urls: [
		'https://github.com/terraform-linters/tflint/releases/download/v{version}/tflint_windows_386.zip',
		'https://github.com/terraform-linters/tflint/releases/download/v{version}/tflint_windows_amd64.zip',
	],
});
