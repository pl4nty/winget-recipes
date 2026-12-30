export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fadeltd',
		repo: 'xiaomi-debloater',
	},
	urls: [
		'https://github.com/fadeltd/xiaomi-debloater/releases/download/v{version}/xiaomi-debloater-v{version}-windows-amd64.exe',
		'https://github.com/fadeltd/xiaomi-debloater/releases/download/v{version}/xiaomi-debloater-v{version}-windows-arm64.exe',
	],
});
