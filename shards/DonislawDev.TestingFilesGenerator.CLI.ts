export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'donislawdev',
		repo: 'TestingFilesGenerator',
	},
	urls: [
		'https://github.com/donislawdev/TestingFilesGenerator/releases/download/v{version}/tfg_{version}_windows_amd64.zip',
		'https://github.com/donislawdev/TestingFilesGenerator/releases/download/v{version}/tfg_{version}_windows_arm64.zip',
	],
});
