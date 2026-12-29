export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'terraform-entertainment',
		repo: 'uasset-translator',
	},
	urls: [
		'https://github.com/terraform-entertainment/uasset-translator/releases/download/v{version}/uasset-translator-{version}-win-x64.zip',
	],
});
