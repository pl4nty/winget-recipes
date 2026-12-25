export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'etcd-io',
		repo: 'etcd',
	},
	urls: [
		'https://github.com/etcd-io/etcd/releases/download/v{version}/etcd-v{version}-windows-amd64.zip',
	],
});
