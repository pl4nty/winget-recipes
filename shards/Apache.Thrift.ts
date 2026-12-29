export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'apache',
		repo: 'thrift',
	},
	urls: [
		'https://github.com/apache/thrift/releases/download/v{version}/thrift-{version}-setup.exe',
	],
});
