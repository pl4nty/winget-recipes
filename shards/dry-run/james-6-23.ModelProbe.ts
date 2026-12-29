export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'james-6-23',
		repo: 'ModelProbe',
	},
	urls: [
		'https://github.com/james-6-23/ModelProbe/releases/download/v{version}/ModelProbe-{version}-windows-x64-setup.exe',
		'https://github.com/james-6-23/ModelProbe/releases/download/v{version}/ModelProbe-{version}-windows-arm64-setup.exe',
		'https://github.com/james-6-23/ModelProbe/releases/download/v{version}/ModelProbe-{version}-windows-x64.msi',
	],
});
