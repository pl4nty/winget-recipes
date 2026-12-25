export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aserto-dev',
		repo: 'ds-load',
	},
	urls: [
		'https://github.com/aserto-dev/ds-load/releases/download/v{version}/ds-load_{version}_windows_x86_64.zip',
	],
});
