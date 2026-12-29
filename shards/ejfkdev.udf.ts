export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ejfkdev',
		repo: 'udf',
	},
	urls: [
		'https://github.com/ejfkdev/udf/releases/download/v{version}/udf_v{version}_windows_arm64.zip',
		'https://github.com/ejfkdev/udf/releases/download/v{version}/udf_v{version}_windows_amd64.zip',
	],
});
