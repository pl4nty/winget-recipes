export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yartat',
		repo: 'AchievementCaretaker',
	},
	urls: [
		'https://github.com/yartat/AchievementCaretaker/releases/download/v{version}/achievement-caretaker-{version}-win-x64-setup.exe',
		'https://github.com/yartat/AchievementCaretaker/releases/download/v{version}/achievement-caretaker-{version}-win-x86-setup.exe',
	],
});
