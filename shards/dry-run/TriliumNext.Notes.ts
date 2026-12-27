export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TriliumNext',
		repo: 'Trilium',
	},
	urls: [
		'https://github.com/TriliumNext/Trilium/releases/download/v{version}/TriliumNotes-v{version}-windows-x64.exe',
		'https://github.com/TriliumNext/Trilium/releases/download/v{version}/TriliumNotes-v{version}-windows-arm64.exe',
	],
});
