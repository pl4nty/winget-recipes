export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://github.com/cristianobleve/chrono/releases/latest/download/latest.json',
		platforms: ['windows-x86_64'],
	},
	urls: [
		'https://github.com/cristianobleve/chrono/releases/download/v{version}/Chrono_{version}_x64-setup.exe',
	],
	releaseNotes: {
		source: 'github',
		owner: 'cristianobleve',
		repo: 'chrono',
		tag: 'v{version}',
	},
});
