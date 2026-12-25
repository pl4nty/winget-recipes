export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'flowscripter',
		repo: 'example-host-application',
	},
	urls: [
		'https://github.com/flowscripter/example-host-application/releases/download/v{version}/example-host-application_Windows_x64.zip',
		'https://github.com/flowscripter/example-host-application/releases/download/v{version}/example-host-application_Windows_arm64.zip',
	],
});
