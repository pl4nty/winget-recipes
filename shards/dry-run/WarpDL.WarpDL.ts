export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'warpdl',
		repo: 'warpdl',
	},
	urls: [
		'https://github.com/warpdl/warpdl/releases/download/v{version}/warpdl_{version}_windows_amd64.zip',
		'https://github.com/warpdl/warpdl/releases/download/v{version}/warpdl_{version}_windows_arm64.zip',
	],
});
