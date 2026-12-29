function v11J(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'ibmruntimes',
			repo: 'semeru11-binaries',
			tagRegex: /^jdk-/,
		},
		urls: [
			`https://github.com/ibmruntimes/semeru11-binaries/releases/download/{github.rawTag}/ibm-semeru-open-${file}_x64_windows_{version}.msi`,
		],
	});
}

function v17J(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'ibmruntimes',
			repo: 'semeru17-binaries',
			tagRegex: /^jdk-/,
		},
		urls: [
			`https://github.com/ibmruntimes/semeru17-binaries/releases/download/{github.rawTag}/ibm-semeru-open-${file}_x64_windows_{version}.msi`,
		],
	});
}

function v21J(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'ibmruntimes',
			repo: 'semeru21-binaries',
			tagRegex: /^jdk-/,
		},
		urls: [
			`https://github.com/ibmruntimes/semeru21-binaries/releases/download/{github.rawTag}/ibm-semeru-open-${file}_x64_windows_{version}.msi`,
		],
	});
}

function v25J(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'ibmruntimes',
			repo: 'semeru25-binaries',
			tagRegex: /^jdk-/,
		},
		urls: [
			`https://github.com/ibmruntimes/semeru25-binaries/releases/download/{github.rawTag}/ibm-semeru-open-${file}_x64_windows_{version}.msi`,
		],
	});
}

function v26J(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'ibmruntimes',
			repo: 'semeru26-binaries',
			tagRegex: /^jdk-/,
		},
		urls: [
			`https://github.com/ibmruntimes/semeru26-binaries/releases/download/{github.rawTag}/ibm-semeru-open-${file}_x64_windows_{version}.msi`,
		],
	});
}

function v27J(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'ibmruntimes',
			repo: 'semeru27-binaries',
			tagRegex: /^jdk-/,
		},
		urls: [
			`https://github.com/ibmruntimes/semeru27-binaries/releases/download/{github.rawTag}/ibm-semeru-open-${file}_x64_windows_{version}.msi`,
		],
	});
}

function v8J(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'ibmruntimes',
			repo: 'semeru8-binaries',
			tagRegex: /^jdk-/,
		},
		urls: [
			`https://github.com/ibmruntimes/semeru8-binaries/releases/download/{github.rawTag}/ibm-semeru-open-${file}_x86-32_windows_{version}.msi`,
			`https://github.com/ibmruntimes/semeru8-binaries/releases/download/{github.rawTag}/ibm-semeru-open-${file}_x64_windows_{version}.msi`,
		],
	});
}

export default {
	'IBM.Semeru.8.JDK': v8J('jdk'),
	'IBM.Semeru.8.JRE': v8J('jre'),
	'IBM.Semeru.11.JDK': v11J('jdk'),
	'IBM.Semeru.11.JRE': v11J('jre'),
	'IBM.Semeru.17.JDK': v17J('jdk'),
	'IBM.Semeru.17.JRE': v17J('jre'),
	'IBM.Semeru.21.JDK': v21J('jdk'),
	'IBM.Semeru.21.JRE': v21J('jre'),
	'IBM.Semeru.25.JDK': v25J('jdk'),
	'IBM.Semeru.25.JRE': v25J('jre'),
	'IBM.Semeru.26.JDK': v26J('jdk'),
	'IBM.Semeru.26.JRE': v26J('jre'),
	'IBM.Semeru.27.JDK': v27J('jdk'),
	'IBM.Semeru.27.JRE': v27J('jre'),
};
