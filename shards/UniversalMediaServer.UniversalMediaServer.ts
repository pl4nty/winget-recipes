export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'UniversalMediaServer',
		repo: 'UniversalMediaServer',
	},
	urls: [
		'https://github.com/UniversalMediaServer/UniversalMediaServer/releases/download/{version}/UMS-Windows-{version}-x86_64.exe',
		'https://github.com/UniversalMediaServer/UniversalMediaServer/releases/download/{version}/UMS-Windows-{version}-x86.exe',
	],
});
