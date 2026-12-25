export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sacloud',
		repo: 'usacloud',
	},
	urls: [
		'https://github.com/sacloud/usacloud/releases/download/v{version}/usacloud_windows-amd64.zip',
		'https://github.com/sacloud/usacloud/releases/download/v{version}/usacloud_windows-arm64.zip',
		'https://github.com/sacloud/usacloud/releases/download/v{version}/usacloud_windows-386.zip',
	],
});
