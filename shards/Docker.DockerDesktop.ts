export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://docs.docker.com/desktop/release-notes/',
		regex:
			/>(?<version>\d+(?:\.\d+)+)<\/a><\/h2>[^<]*<em[^>]*>[^<]*<\/em><blockquote[^>]*><p[^>]*>Download Docker Desktop<\/p><div[^>]*><ul><li><a [^>]*href="https:\/\/desktop\.docker\.com\/win\/main\/amd64\/(?<build>\d+)\//i,
	},
	urls: [
		'https://desktop.docker.com/win/main/amd64/{captures.build}/Docker%20Desktop%20Installer.exe',
		'https://desktop.docker.com/win/main/arm64/{captures.build}/Docker%20Desktop%20Installer.exe',
	],
});
