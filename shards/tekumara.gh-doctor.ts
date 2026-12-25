export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tekumara',
		repo: 'gh-doctor',
	},
	urls: [
		'https://github.com/tekumara/gh-doctor/releases/download/{github.rawTag}/gh-doctor-windows-arm64.exe',
		'https://github.com/tekumara/gh-doctor/releases/download/{github.rawTag}/gh-doctor-windows-amd64.exe',
	],
});
