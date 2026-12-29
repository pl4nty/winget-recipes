export default {
	'youtube-dl.youtube-dl': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'ytdl-org',
			repo: 'youtube-dl',
		},
		urls: [
			'https://github.com/ytdl-org/youtube-dl/releases/download/{github.rawTag}/youtube-dl.exe',
		],
	}),
	'youtube-dl.youtube-dl.nightly': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'ytdl-org',
			repo: 'ytdl-nightly',
		},
		urls: ['https://github.com/ytdl-org/ytdl-nightly/releases/download/{version}/youtube-dl.exe'],
	}),
};
