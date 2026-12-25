export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rclone',
		repo: 'rclone',
	},
	urls: [
		'https://github.com/rclone/rclone/releases/download/v{version}/rclone-v{version}-windows-386.zip',
		'https://github.com/rclone/rclone/releases/download/v{version}/rclone-v{version}-windows-amd64.zip',
		'https://github.com/rclone/rclone/releases/download/v{version}/rclone-v{version}-windows-arm64.zip',
	],
});
