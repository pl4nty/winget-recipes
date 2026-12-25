export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pluveto',
		repo: 'flydav',
	},
	urls: [
		'https://github.com/pluveto/flydav/releases/download/v{version}/flydav-app-windows-386.zip',
		'https://github.com/pluveto/flydav/releases/download/v{version}/flydav-app-windows-amd64.zip',
		'https://github.com/pluveto/flydav/releases/download/v{version}/flydav-app-windows-arm.zip',
		'https://github.com/pluveto/flydav/releases/download/v{version}/flydav-app-windows-arm64.zip',
	],
});
