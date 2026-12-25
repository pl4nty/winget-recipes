export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/BarryCarlyon/twitch_extension_tools/releases/latest/download/latest.yml',
	},
	releaseNotes: {
		source: 'github',
		owner: 'BarryCarlyon',
		repo: 'twitch_extension_tools',
		tag: 'v{version}',
	},
});
