function goCD(file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://download.gocd.org/releases.json',
			regex: /"go_full_version":"(?<version>\d+(?:\.\d+)+-\d+)"(?![\s\S]*"go_full_version")/i,
		},
		urls: [
			`https://download.gocd.org/binaries/{version}/win/go-${file}-{version}-jre-64bit-setup.exe`,
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.gocd.org/releases/',
		},
	});
}

export default {
	'GoCD.Agent': goCD('agent'),
	'GoCD.Server': goCD('server'),
};
