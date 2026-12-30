export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'endcloud',
		repo: 'bbhouse-tauri',
		method: 'api-sort',
		assetRegex: /_x64_en-US\.msi$/i,
	},
});
