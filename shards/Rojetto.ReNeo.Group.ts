function reNeo(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'Rojetto',
			repo: 'ReNeo',
		},
		urls: [`https://github.com/Rojetto/ReNeo/releases/download/v{version}/ReNeo_${file}.zip`],
	});
}

export default {
	'Rojetto.ReNeo.3l': reNeo('3l'),
	'Rojetto.ReNeo.bone': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'Rojetto',
			repo: 'ReNeo',
		},
		urls: ['https://github.com/Rojetto/ReNeo/releases/download/{github.rawTag}/ReNeo_Bone.zip'],
	}),
	'Rojetto.ReNeo.neo2': reNeo('Neo'),
	'Rojetto.ReNeo.NeoQWERTZ': reNeo('NeoQwertz'),
};
