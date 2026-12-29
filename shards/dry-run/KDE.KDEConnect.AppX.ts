export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/network/kdeconnect-kde/release-26.12/windows/',
		regex:
			/(?<link>[^"'\s<>]*?kdeconnect-kde-release_[\d._-]+-windows-cl-msvc\d+-x86_64-sideload\.appx)/i,
	},
	urls: [
		'https://cdn.kde.org/ci-builds/network/kdeconnect-kde/release-26.12/windows/{captures.link}',
	],
});
