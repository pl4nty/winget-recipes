export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jvonscheidt',
		repo: 'm3u-viewer',
	},
	urls: [
		'https://github.com/jvonscheidt/m3u-viewer/releases/download/v{version}/m3u-viewer-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
