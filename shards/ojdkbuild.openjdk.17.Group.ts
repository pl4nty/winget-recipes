function openjdk(file: string) {
	return defineShard({
		strategy: 'github-release',
		version: {
			source: 'display',
		},
		github: {
			owner: 'ojdkbuild',
			repo: 'ojdkbuild',
			tagRegex: /^java-17-openjdk-(?=\d)/,
		},
		urls: [
			`https://github.com/ojdkbuild/ojdkbuild/releases/download/{github.rawTag|-debug-|-}/{github.rawTag|-debug-|-}.${file}win.x86_64.msi`,
		],
	});
}

export default {
	'ojdkbuild.openjdk.17.jdk': openjdk(''),
	'ojdkbuild.openjdk.17.jre': openjdk('jre.'),
};
