export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zhyk1320-jpg',
		repo: 'quicksoundtray',
	},
	urls: [
		'https://github.com/zhyk1320-jpg/quicksoundtray/releases/download/v{version}/QuickSoundTray-Setup.exe',
		'https://github.com/zhyk1320-jpg/quicksoundtray/releases/download/v{version}/QuickSoundTray-Setup-AllUsers.exe',
	],
});
