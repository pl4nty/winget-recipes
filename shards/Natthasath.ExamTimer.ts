export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'natthasath',
		repo: 'exam-timer',
	},
	urls: [
		'https://github.com/natthasath/exam-timer/releases/download/{github.rawTag}/ExamTimer.exe',
	],
});
