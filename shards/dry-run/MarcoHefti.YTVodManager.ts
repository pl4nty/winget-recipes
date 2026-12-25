export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'marcohefti',
		repo: 'yt-vod-manager',
	},
	urls: [
		'https://github.com/marcohefti/yt-vod-manager/releases/download/v{version}/yt-vod-manager_v{version}_windows_amd64.zip',
	],
});
