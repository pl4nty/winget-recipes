export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://api.azul.com/metadata/v1/zulu/packages/?java_version=7&os=windows&archive_type=msi&java_package_type=jdk&javafx_bundled=false&release_status=ga&availability_types=CA&latest=true',
		regex:
			/"name":\s*"(?<file>zulu(?<version>\d+(?:\.\d+)+)-(?:ca-)?jdk\d+(?:\.\d+)+-win_x64\.msi)"/i,
	},
	urls: ['https://cdn.azul.com/zulu/bin/{captures.file}'],
});
