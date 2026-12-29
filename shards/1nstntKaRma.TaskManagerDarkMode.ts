export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '1nstntKaRma',
		repo: 'Task-Manager-Win10-Dark-Mode',
	},
	urls: [
		'https://github.com/1nstntKaRma/Task-Manager-Win10-Dark-Mode/releases/download/v{version}/TaskManagerDark.exe',
	],
});
