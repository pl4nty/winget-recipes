export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tidepool-org',
		repo: 'uploader',
	},
	urls: [
		'https://github.com/tidepool-org/uploader/releases/download/v{version}/Tidepool-Uploader-Setup-{version}.exe',
	],
});
