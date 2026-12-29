export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://version.cyberduck.io/windows/changelog.rss',
		regex: /release\/Cyberduck-Installer-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://update.cyberduck.io/release/Cyberduck-Installer-{version}.exe',
		'https://update.cyberduck.io/release/Cyberduck-Installer-{version}.msi',
	],
});
