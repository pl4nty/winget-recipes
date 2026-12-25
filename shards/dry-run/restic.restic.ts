export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'restic',
		repo: 'restic',
	},
	urls: [
		'https://github.com/restic/restic/releases/download/v{version}/restic_{version}_windows_386.zip',
		'https://github.com/restic/restic/releases/download/v{version}/restic_{version}_windows_amd64.zip',
	],
});
