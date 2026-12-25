export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gtamas',
		repo: 'etcdmanager',
	},
	urls: [
		'https://github.com/gtamas/etcdmanager/releases/download/{github.rawTag}/etcd-manager-{version}-win64.exe',
	],
});
