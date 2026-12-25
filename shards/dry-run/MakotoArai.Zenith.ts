export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MakotoArai-CN',
		repo: 'zenith',
	},
	urls: [
		'https://github.com/MakotoArai-CN/zenith/releases/download/v{version}/zenith-windows-i386.exe.zip',
		'https://github.com/MakotoArai-CN/zenith/releases/download/v{version}/zenith-windows-x86_64.exe.zip',
		'https://github.com/MakotoArai-CN/zenith/releases/download/v{version}/zenith-windows-aarch64.exe.zip',
	],
});
