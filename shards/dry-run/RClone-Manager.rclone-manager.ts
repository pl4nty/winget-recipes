export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Zarestia-Dev',
		repo: 'rclone-manager',
	},
	urls: [
		'https://github.com/Zarestia-Dev/rclone-manager/releases/download/v{version}/rclone-manager-{version}-windows-x64.msi',
		'https://github.com/Zarestia-Dev/rclone-manager/releases/download/v{version}/rclone-manager-{version}-windows-arm64.msi',
	],
});
