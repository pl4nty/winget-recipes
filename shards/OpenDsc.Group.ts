function openDsc(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'opendsc',
			repo: 'opendsc',
		},
		urls: [
			`https://github.com/opendsc/opendsc/releases/download/v{version}/OpenDSC.${file}-{version}.msi`,
		],
	});
}

export default {
	'OpenDsc.Lcm': openDsc('Lcm'),
	'OpenDsc.Resources': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'opendsc',
			repo: 'opendsc',
		},
		urls: [
			'https://github.com/opendsc/opendsc/releases/download/{github.rawTag}/OpenDSC.Resources-{version}.msi',
		],
	}),
	'OpenDsc.Resources.Portable': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'opendsc',
			repo: 'opendsc',
		},
		urls: [
			'https://github.com/opendsc/opendsc/releases/download/v{version}/OpenDSC.Resources.Windows.Portable-{version}.zip',
		],
	}),
	'OpenDsc.Server': openDsc('Server'),
};
