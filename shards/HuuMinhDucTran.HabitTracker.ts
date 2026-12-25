export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HuuMinhDucTran',
		repo: 'HabitTracker',
	},
	urls: [
		'https://github.com/HuuMinhDucTran/HabitTracker/releases/download/{github.rawTag}/HabitTrackerInstaller.msi',
	],
});
