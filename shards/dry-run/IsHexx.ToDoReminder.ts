export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'IsHexx',
		repo: 'ToDoReminder',
	},
	urls: [
		'https://github.com/IsHexx/ToDoReminder/releases/download/v{version}/ToDoReminder.Setup.{version}.exe',
	],
});
