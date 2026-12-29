export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mlhpdx',
		repo: 'SimplestLoadBalancer',
	},
	urls: [
		'https://github.com/mlhpdx/SimplestLoadBalancer/releases/download/{version}/SimplestLoadBalancer-{version}-win-x64.msi',
		'https://github.com/mlhpdx/SimplestLoadBalancer/releases/download/{version}/SimplestLoadBalancer-{version}-win-arm64.msi',
	],
});
