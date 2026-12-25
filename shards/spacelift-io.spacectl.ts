export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'spacelift-io',
		repo: 'spacectl',
	},
	urls: [
		'https://github.com/spacelift-io/spacectl/releases/download/v{version}/spacectl_{version}_windows_amd64.zip',
		'https://github.com/spacelift-io/spacectl/releases/download/v{version}/spacectl_{version}_windows_arm64.zip',
	],
});
