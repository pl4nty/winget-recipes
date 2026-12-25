export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'anefzaoui',
		repo: 'misterdownloadmanager',
	},
	urls: [
		'https://github.com/anefzaoui/misterdownloadmanager/releases/download/v{version}/MisterDownloadManager-{version}-setup.exe',
	],
});
