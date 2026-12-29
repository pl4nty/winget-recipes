export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hossimo',
		repo: 'CloudDirStat',
	},
	urls: [
		'https://github.com/hossimo/CloudDirStat/releases/download/v{version}/CloudDirStat-v{version}-windows-x64-setup.exe',
		'https://github.com/hossimo/CloudDirStat/releases/download/v{version}/CloudDirStat-v{version}-windows-arm64-setup.exe',
	],
});
