export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://api.azul.com/metadata/v1/zulu/packages/?java_version=16&os=windows&archive_type=msi&java_package_type=jre&javafx_bundled=false&release_status=ga&availability_types=CA&latest=true',
		regex: /"name":\s*"zulu(?<version>\d+(?:\.\d+)+)-ca-jre(?<java>\d+(?:\.\d+)+)-win_x64\.msi"/i,
	},
	urls: [
		'https://cdn.azul.com/zulu/bin/zulu{version}-ca-jre{captures.java}-win_x64.msi',
		'https://cdn.azul.com/zulu/bin/zulu{version}-ca-jre{captures.java}-win_aarch64.msi',
	],
});
