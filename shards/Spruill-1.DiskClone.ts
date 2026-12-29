export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Spruill-1',
		repo: 'DiskClone',
	},
	urls: [
		'https://github.com/Spruill-1/DiskClone/releases/download/v{version}/diskclone-{version}-x64.zip',
		'https://github.com/Spruill-1/DiskClone/releases/download/v{version}/diskclone-{version}-arm64.zip',
	],
});
