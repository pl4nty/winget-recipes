export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shinycake',
		repo: 'quill',
	},
	urls: [
		'https://github.com/shinycake/quill/releases/download/v{version}/quill-windows-x86_64-setup.exe',
	],
});
