export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'arnobpl',
		repo: 'SymlinkCreator',
	},
	urls: [
		'https://github.com/arnobpl/SymlinkCreator/releases/download/{github.rawTag}/Symlink.Creator.arm64.zip',
		'https://github.com/arnobpl/SymlinkCreator/releases/download/{github.rawTag}/Symlink.Creator.x64.zip',
	],
});
