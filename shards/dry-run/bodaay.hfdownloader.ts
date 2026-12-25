export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bodaay',
		repo: 'HuggingFaceModelDownloader',
	},
	urls: [
		'https://github.com/bodaay/HuggingFaceModelDownloader/releases/download/v{version}/hfdownloader_windows_amd64_v{version}.exe',
	],
});
