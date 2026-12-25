export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'limburatorul',
		repo: 'file-labs',
	},
	urls: [
		'https://github.com/limburatorul/file-labs/releases/download/v{version}/FileLabs-{version}-setup.exe',
	],
});
