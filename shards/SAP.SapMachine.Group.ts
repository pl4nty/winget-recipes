function sapMachine(regex: RegExp, file: string) {
	return defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://sap.github.io/SapMachine/assets/data/sapmachine-releases-all.json',
			regex,
		},
		urls: [
			`https://github.com/SAP/SapMachine/releases/download/sapmachine-{version}/sapmachine-${file}-{version}_windows-x64_bin.msi`,
		],
		releaseNotes: {
			releaseNotesUrl: 'https://github.com/SAP/SapMachine/releases/tag/sapmachine-{version}',
		},
	});
}

function v26J(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'SAP',
			repo: 'SapMachine',
			method: 'api-sort',
			tagRegex: /^sapmachine-(?=26(?:\.|$))/,
			perPage: 100,
		},
		urls: [
			`https://github.com/SAP/SapMachine/releases/download/sapmachine-{version}/sapmachine-${file}-{version}_windows-x64_bin.msi`,
		],
		version: {
			source: 'display',
		},
	});
}

export default {
	'SAP.SapMachine.11.JDK': sapMachine(/sapmachine-jdk-(11(?:\.\d+)+)_windows-x64_bin\.msi/i, 'jdk'),
	'SAP.SapMachine.11.JRE': sapMachine(/sapmachine-jre-(11(?:\.\d+)+)_windows-x64_bin\.msi/i, 'jre'),
	'SAP.SapMachine.22.JDK': sapMachine(/sapmachine-jdk-(22(?:\.\d+)+)_windows-x64_bin\.msi/i, 'jdk'),
	'SAP.SapMachine.22.JRE': sapMachine(/sapmachine-jre-(22(?:\.\d+)+)_windows-x64_bin\.msi/i, 'jre'),
	'SAP.SapMachine.23.JDK': sapMachine(/sapmachine-jdk-(23(?:\.\d+)+)_windows-x64_bin\.msi/i, 'jdk'),
	'SAP.SapMachine.23.JRE': sapMachine(/sapmachine-jre-(23(?:\.\d+)+)_windows-x64_bin\.msi/i, 'jre'),
	'SAP.SapMachine.26.JDK': v26J('jdk'),
	'SAP.SapMachine.26.JRE': v26J('jre'),
};
