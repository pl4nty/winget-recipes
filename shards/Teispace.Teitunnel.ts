export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://github.com/teispace/teitunnel/releases/latest/download/latest.json',
		platforms: ['windows-x86_64', 'windows-aarch64'],
	},
	releaseNotes: {
		source: 'github',
		owner: 'teispace',
		repo: 'teitunnel',
		tag: 'v{version}',
	},
});
