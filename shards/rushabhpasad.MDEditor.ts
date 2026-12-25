export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rushabhpasad',
		repo: 'md-editor',
	},
	urls: [
		'https://github.com/rushabhpasad/md-editor/releases/download/v{version}/MD.Editor_{version}_x64_en-US.msi',
		'https://github.com/rushabhpasad/md-editor/releases/download/v{version}/MD.Editor_{version}_x64-setup.exe',
	],
});
