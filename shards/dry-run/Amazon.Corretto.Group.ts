function corretto(major: string) {
	return defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: [`https://corretto.aws/downloads/latest/amazon-corretto-${major}-x64-windows-jdk.msi`],
			regex:
				/\/downloads\/resources\/(\d+(?:\.\d+){3})(?:\.\d+)*\/amazon-corretto-[\d.]+-windows-x(?:64|86)\.msi$/i,
		},
		releaseNotes: {
			releaseNotesUrl: `https://github.com/corretto/corretto-${major}/blob/develop/CHANGELOG.md`,
		},
	});
}

function v8J(page: string) {
	return defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: [
				`https://corretto.aws/downloads/latest/amazon-corretto-8-x86-windows-${page}.msi`,
				`https://corretto.aws/downloads/latest/amazon-corretto-8-x64-windows-${page}.msi`,
			],
			regex: new RegExp(
				String.raw`\/downloads\/resources\/8\.(\d+)\.\d+\.\d+\/amazon-corretto-8\.[\d.]+-windows-x(?:64|86)-${page}\.msi$`,
				'i',
			),
		},
		version: '1.8.0.{version}',
		releaseNotes: {
			releaseNotesUrl: 'https://github.com/corretto/corretto-8/blob/develop/CHANGELOG.md',
		},
	});
}

export default {
	'Amazon.Corretto.8.JDK': v8J('jdk'),
	'Amazon.Corretto.8.JRE': v8J('jre'),
	'Amazon.Corretto.11.JDK': defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: [
				'https://corretto.aws/downloads/latest/amazon-corretto-11-x86-windows-jdk.msi',
				'https://corretto.aws/downloads/latest/amazon-corretto-11-x64-windows-jdk.msi',
			],
			regex:
				/\/downloads\/resources\/(\d+(?:\.\d+){3})(?:\.\d+)*\/amazon-corretto-[\d.]+-windows-x(?:64|86)\.msi$/i,
		},
		releaseNotes: {
			releaseNotesUrl: 'https://github.com/corretto/corretto-11/blob/develop/CHANGELOG.md',
		},
	}),
	'Amazon.Corretto.17.JDK': corretto('17'),
	'Amazon.Corretto.21.JDK': corretto('21'),
	'Amazon.Corretto.22.JDK': corretto('22'),
	'Amazon.Corretto.23.JDK': corretto('23'),
	'Amazon.Corretto.24.JDK': corretto('24'),
	'Amazon.Corretto.25.JDK': corretto('25'),
	'Amazon.Corretto.26.JDK': corretto('26'),
	'Amazon.Corretto.27.JDK': corretto('27'),
};
