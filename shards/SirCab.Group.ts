function sirCab(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'massimopaganigh',
			repo: 'SirCab',
		},
		urls: [
			`https://github.com/massimopaganigh/SirCab/releases/download/{version}/SirCab.${file}_fat.zip`,
		],
	});
}

export default {
	'SirCab.SirCabCLI': sirCab('CLI'),
	'SirCab.SirCabUI': sirCab('UI'),
};
