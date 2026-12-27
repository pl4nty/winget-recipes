export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cpamp-hq',
		repo: 'cpamp',
	},
	urls: [
		'https://github.com/cpamp-hq/cpamp/releases/download/v{version}/cpa-manager-plus_v{version}_windows_amd64.zip',
		'https://github.com/cpamp-hq/cpamp/releases/download/v{version}/cpa-manager-plus_v{version}_windows_arm64.zip',
	],
});
