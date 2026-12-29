function zuluFX(javaVersion: string, javaPackageType: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://api.azul.com/metadata/v1/zulu/packages/?java_version=${javaVersion}&os=windows&archive_type=msi&java_package_type=${javaPackageType}&javafx_bundled=true&release_status=ga&availability_types=CA&latest=true`,
			regex: new RegExp(
				String.raw`"name":\s*"zulu(?<version>\d+(?:\.\d+)+)-ca-fx-${javaPackageType}(?<java>\d+(?:\.\d+)+)-win_x64\.msi"`,
				'i',
			),
		},
		urls: [
			`https://cdn.azul.com/zulu/bin/zulu{version}-ca-fx-${javaPackageType}{captures.java}-win_x64.msi`,
		],
	});
}

export default {
	'Azul.ZuluFX.11.JDK': zuluFX('11', 'jdk'),
	'Azul.ZuluFX.15.JDK': zuluFX('15', 'jdk'),
	'Azul.ZuluFX.17.JDK': zuluFX('17', 'jdk'),
	'Azul.ZuluFX.17.JRE': zuluFX('17', 'jre'),
	'Azul.ZuluFX.18.JDK': zuluFX('18', 'jdk'),
	'Azul.ZuluFX.19.JDK': zuluFX('19', 'jdk'),
	'Azul.ZuluFX.20.JDK': zuluFX('20', 'jdk'),
	'Azul.ZuluFX.21.JDK': zuluFX('21', 'jdk'),
	'Azul.ZuluFX.21.JRE': zuluFX('21', 'jre'),
	'Azul.ZuluFX.22.JDK': zuluFX('22', 'jdk'),
	'Azul.ZuluFX.24.JDK': zuluFX('24', 'jdk'),
	'Azul.ZuluFX.25.JDK': zuluFX('25', 'jdk'),
	'Azul.ZuluFX.25.JRE': zuluFX('25', 'jre'),
};
