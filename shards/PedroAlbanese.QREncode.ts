export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://sourceforge.net/projects/qrencode-for-windows/rss?path=/',
		regex: /\/files\/QREncode-(\d+(?:\.\d+)+)_Win32%28static%29\.zip\/download/i,
	},
	urls: [
		'https://sourceforge.net/projects/qrencode-for-windows/files/QREncode-{version}_Win32(static).zip/download',
	],
});
