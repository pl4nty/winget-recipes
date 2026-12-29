function corretto(major: string) {
	return defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: [`https://corretto.aws/downloads/latest/amazon-corretto-${major}-x64-windows-jdk.msi`],
			regex:
				/\/resources\/(?<full>(?<version>\d+(?:\.\d+){3})(?:\.\d+)?)\/amazon-corretto-[\d.]+-windows-x64\.msi$/i,
		},
		urls: [
			'https://corretto.aws/downloads/resources/{captures.full}/amazon-corretto-{captures.full}-windows-x64.msi',
		],
		releaseNotes: {
			releaseNotesUrl: `https://github.com/corretto/corretto-${major}/blob/develop/CHANGELOG.md`,
		},
	});
}

export default {
	'Amazon.Corretto.18.JDK': corretto('18'),
	'Amazon.Corretto.19.JDK': corretto('19'),
	'Amazon.Corretto.20.JDK': corretto('20'),
};
