function zulu(javaVersion: string, javaPackageType: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://api.azul.com/metadata/v1/zulu/packages/?java_version=${javaVersion}&os=windows&archive_type=msi&java_package_type=${javaPackageType}&javafx_bundled=false&release_status=ga&availability_types=CA&latest=true`,
			regex: new RegExp(
				String.raw`"name":\s*"zulu(?<version>\d+(?:\.\d+)+)-ca-${javaPackageType}(?<java>\d+(?:\.\d+)+)-win_x64\.msi"`,
				'i',
			),
		},
		urls: [
			`https://cdn.azul.com/zulu/bin/zulu{version}-ca-${javaPackageType}{captures.java}-win_x64.msi`,
		],
	});
}

function zuluPageMatch(javaVersion: string, javaPackageType: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://api.azul.com/metadata/v1/zulu/packages/?java_version=${javaVersion}&os=windows&archive_type=msi&java_package_type=${javaPackageType}&javafx_bundled=false&release_status=ga&availability_types=CA&latest=true`,
			regex: new RegExp(
				String.raw`"name":\s*"zulu(?<version>\d+(?:\.\d+)+)-ca-${javaPackageType}(?<java>\d+(?:\.\d+)+)-win_i686\.msi"`,
				'i',
			),
		},
		urls: [
			`https://cdn.azul.com/zulu/bin/zulu{version}-ca-${javaPackageType}{captures.java}-win_i686.msi`,
			`https://cdn.azul.com/zulu/bin/zulu{version}-ca-${javaPackageType}{captures.java}-win_x64.msi`,
		],
	});
}

function v16J(javaPackageType: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://api.azul.com/metadata/v1/zulu/packages/?java_version=16&os=windows&archive_type=msi&java_package_type=${javaPackageType}&javafx_bundled=false&release_status=ga&availability_types=CA&latest=true`,
			regex: new RegExp(
				String.raw`"name":\s*"zulu(?<version>\d+(?:\.\d+)+)-ca-${javaPackageType}(?<java>\d+(?:\.\d+)+)-win_x64\.msi"`,
				'i',
			),
		},
		urls: [
			`https://cdn.azul.com/zulu/bin/zulu{version}-ca-${javaPackageType}{captures.java}-win_x64.msi`,
			`https://cdn.azul.com/zulu/bin/zulu{version}-ca-${javaPackageType}{captures.java}-win_aarch64.msi`,
		],
	});
}

export default {
	'Azul.Zulu.8.JDK': zuluPageMatch('8', 'jdk'),
	'Azul.Zulu.8.JRE': zuluPageMatch('8', 'jre'),
	'Azul.Zulu.9.JDK': zulu('9', 'jdk'),
	'Azul.Zulu.9.JRE': zulu('9', 'jre'),
	'Azul.Zulu.10.JDK': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://api.azul.com/metadata/v1/zulu/packages/?java_version=10&os=windows&archive_type=msi&java_package_type=jdk&javafx_bundled=false&release_status=ga&availability_types=CA&latest=true',
			regex:
				/"name":\s*"zulu(?<version>\d+\.\d+)(?<patch>(?:\.\d+)+)-ca-jdk(?<java>\d+(?:\.\d+)+)-win_x64\.msi"/i,
		},
		urls: [
			'https://cdn.azul.com/zulu/bin/zulu{version}{captures.patch}-ca-jdk{captures.java}-win_x64.msi',
		],
	}),
	'Azul.Zulu.11.JDK': zuluPageMatch('11', 'jdk'),
	'Azul.Zulu.11.JRE': zuluPageMatch('11', 'jre'),
	'Azul.Zulu.12.JDK': zulu('12', 'jdk'),
	'Azul.Zulu.12.JRE': zulu('12', 'jre'),
	'Azul.Zulu.13.JDK': zulu('13', 'jdk'),
	'Azul.Zulu.13.JRE': zulu('13', 'jre'),
	'Azul.Zulu.14.JDK': zulu('14', 'jdk'),
	'Azul.Zulu.15.JDK': zulu('15', 'jdk'),
	'Azul.Zulu.15.JRE': zuluPageMatch('15', 'jre'),
	'Azul.Zulu.16.JDK': v16J('jdk'),
	'Azul.Zulu.16.JRE': v16J('jre'),
	'Azul.Zulu.17.JDK': zuluPageMatch('17', 'jdk'),
	'Azul.Zulu.17.JRE': zuluPageMatch('17', 'jre'),
	'Azul.Zulu.18.JDK': zuluPageMatch('18', 'jdk'),
	'Azul.Zulu.18.JRE': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://api.azul.com/metadata/v1/zulu/packages/?java_version=18&os=windows&archive_type=msi&java_package_type=jre&javafx_bundled=false&release_status=ga&availability_types=CA&latest=true',
			regex:
				/"name":\s*"zulu(?<version>\d+(?:\.\d+)+)-ca-jre(?<java>\d+(?:\.\d+)+)-win_i686\.msi"/i,
		},
		urls: ['https://cdn.azul.com/zulu/bin/zulu{version}-ca-jre{captures.java}-win_i686.msi'],
	}),
	'Azul.Zulu.19.JDK': zulu('19', 'jdk'),
	'Azul.Zulu.20.JDK': zulu('20', 'jdk'),
	'Azul.Zulu.21.JDK': zulu('21', 'jdk'),
	'Azul.Zulu.21.JRE': zulu('21', 'jre'),
	'Azul.Zulu.22.JDK': zulu('22', 'jdk'),
	'Azul.Zulu.23.JDK': zulu('23', 'jdk'),
	'Azul.Zulu.24.JDK': zulu('24', 'jdk'),
	'Azul.Zulu.25.JDK': zulu('25', 'jdk'),
	'Azul.Zulu.25.JRE': zulu('25', 'jre'),
	'Azul.Zulu.26.JDK': zulu('26', 'jdk'),
	'Azul.Zulu.27.JDK': zulu('27', 'jdk'),
};
