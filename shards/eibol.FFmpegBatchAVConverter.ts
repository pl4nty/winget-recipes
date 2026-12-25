export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'eibols',
		repo: 'ffmpeg_batch',
	},
	urls: [
		'https://github.com/eibols/ffmpeg_batch/releases/download/{github.rawTag}/FFBatch_AV_Converter_{version}_64bit.exe',
	],
});
