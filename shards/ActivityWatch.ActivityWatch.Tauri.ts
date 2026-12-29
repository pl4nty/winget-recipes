export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ActivityWatch',
		repo: 'activitywatch',
	},
	urls: [
		'https://github.com/ActivityWatch/activitywatch/releases/download/v{version}/activitywatch-tauri-v{version}-windows-x86_64-setup.exe',
	],
});
