export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'coder',
		repo: 'coder',
		method: 'api-sort',
		perPage: 100,
	},
	urls: [
		'https://github.com/coder/coder/releases/download/v{version}/coder_{version}_windows_amd64.zip',
		'https://github.com/coder/coder/releases/download/v{version}/coder_{version}_windows_amd64_installer.exe',
		'https://github.com/coder/coder/releases/download/v{version}/coder_{version}_windows_arm64.zip',
	],
});
