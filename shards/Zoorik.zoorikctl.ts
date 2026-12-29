export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'getzoorik',
		repo: 'zoorikctl',
	},
	urls: [
		'https://github.com/getzoorik/zoorikctl/releases/download/v{version}/zoorikctl_v{version}_windows_amd64.zip',
		'https://github.com/getzoorik/zoorikctl/releases/download/v{version}/zoorikctl_v{version}_windows_arm64.zip',
	],
});
