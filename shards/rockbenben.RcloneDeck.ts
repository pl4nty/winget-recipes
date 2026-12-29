export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rockbenben',
		repo: 'rclone-deck',
	},
	urls: [
		'https://github.com/rockbenben/rclone-deck/releases/download/v{version}/rclone-deck_{version}_x64-setup.exe',
	],
});
