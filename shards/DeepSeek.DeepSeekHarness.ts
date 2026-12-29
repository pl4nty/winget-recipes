export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://download.deepseek.com/dsh-desk/feeds/win-x64/stable.yml',
	},
	releaseNotes: {
		source: 'github',
		owner: 'deepseek-ai',
		repo: 'deepseek-harness',
		tag: 'dsh-v{version}',
	},
});
