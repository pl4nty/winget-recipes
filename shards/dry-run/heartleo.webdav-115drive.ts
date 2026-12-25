export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'heartleo',
		repo: 'webdav-115drive',
	},
	urls: [
		'https://github.com/heartleo/webdav-115drive/releases/download/v{version}/webdav-115drive_v{version}_windows_amd64.zip',
		'https://github.com/heartleo/webdav-115drive/releases/download/v{version}/webdav-115drive_v{version}_windows_arm64.zip',
	],
});
