export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aliyun',
		repo: 'aliyun-cli',
	},
	urls: [
		'https://github.com/aliyun/aliyun-cli/releases/download/v{version}/aliyun-cli-windows-{version}-amd64.zip',
	],
});
