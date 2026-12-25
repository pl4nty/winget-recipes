export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LesFerch',
		repo: 'FolderThumbnailFix',
	},
	urls: [
		'https://github.com/LesFerch/FolderThumbnailFix/releases/download/{github.rawTag}/FolderThumbnailFix.zip',
	],
});
