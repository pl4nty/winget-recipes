export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/Todolist-io/Todolist-releases/releases/latest/download/latest.yml',
	},
	releaseNotes: {
		source: 'github',
		owner: 'Todolist-io',
		repo: 'Todolist-releases',
		tag: 'v{version}',
	},
});
