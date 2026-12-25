export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'agsoto',
		repo: 'timeline-timer',
	},
	urls: [
		'https://github.com/agsoto/timeline-timer/releases/download/{github.rawTag}/Timeline.Timer_{version}_x64_en-US.msi',
		'https://github.com/agsoto/timeline-timer/releases/download/{github.rawTag}/Timeline.Timer_{version}_x64-setup.exe',
	],
});
