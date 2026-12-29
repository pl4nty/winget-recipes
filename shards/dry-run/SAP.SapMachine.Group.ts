function sapMachine(major: string, file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'SAP',
			repo: 'SapMachine',
			method: 'api-sort',
			perPage: 100,
			tagRegex: new RegExp(String.raw`^sapmachine-(?=${major}\.)`),
		},
		urls: [
			`https://github.com/SAP/SapMachine/releases/download/{github.rawTag}/sapmachine-${file}-{version}_windows-x64_bin.msi`,
		],
	});
}

export default {
	'SAP.SapMachine.17.JDK': sapMachine('17', 'jdk'),
	'SAP.SapMachine.17.JRE': sapMachine('17', 'jre'),
	'SAP.SapMachine.21.JDK': sapMachine('21', 'jdk'),
	'SAP.SapMachine.21.JRE': sapMachine('21', 'jre'),
};
