export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'go-task',
		repo: 'task',
	},
	urls: [
		'https://github.com/go-task/task/releases/download/v{version}/task_windows_386.zip',
		'https://github.com/go-task/task/releases/download/v{version}/task_windows_arm64.zip',
		'https://github.com/go-task/task/releases/download/v{version}/task_windows_amd64.zip',
	],
});
