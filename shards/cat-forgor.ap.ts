export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'catforgor',
		repo: 'AssignmentPacker',
	},
	urls: [
		'https://github.com/catforgor/AssignmentPacker/releases/download/{github.rawTag}/ap-windows-x64.exe',
		'https://github.com/catforgor/AssignmentPacker/releases/download/{github.rawTag}/ap-windows-x64.msi',
	],
});
