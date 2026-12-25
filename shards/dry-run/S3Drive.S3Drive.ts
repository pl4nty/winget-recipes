export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 's3drive',
		repo: 'windows-app',
	},
	urls: ['https://github.com/s3drive/windows-app/releases/download/{version}/s3drive-win-x64.exe'],
});
