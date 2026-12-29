export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ejfkdev',
		repo: 'oss',
	},
	urls: [
		'https://github.com/ejfkdev/oss/releases/download/v{version}/oss-v{version}-windows-amd64.zip',
	],
});
