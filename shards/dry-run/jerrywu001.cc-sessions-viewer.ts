export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jerrywu001',
		repo: 'cc-sessions-viewer',
	},
	urls: [
		'https://github.com/jerrywu001/cc-sessions-viewer/releases/download/v{version}/Sessions.Viewer_{version}_x64-setup.exe',
		'https://github.com/jerrywu001/cc-sessions-viewer/releases/download/v{version}/Sessions.Viewer_{version}_x64_en-US.msi',
	],
});
