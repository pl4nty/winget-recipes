export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '5y2znfz2df-del',
		repo: 'floating-pomodoro',
	},
	urls: [
		'https://github.com/5y2znfz2df-del/floating-pomodoro/releases/download/v{version}/Pomodoro-{version}-win-x64.zip',
	],
});
