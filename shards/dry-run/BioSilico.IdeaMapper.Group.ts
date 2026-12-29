function ideaMapper(program: string, name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://update.ideamapper.com/cgi-bin/updateinfo.cgi?program=${program}&os=win32&serialno=0&major=0&minor=0&patchlevel=0`,
			regex: new RegExp(
				String.raw`downloadlink=https:\/\/download\.${name}\.com\/(\d+(?:\.\d+)+)\/windows\/setup_${name}_\d+(?:_\d+)+\.exe`,
				'i',
			),
		},
		urls: [
			{
				url: `https://download.${name}.com/{version}/windows/setup_${name}_{version|.|_}.exe`,
				overrides: {
					Architecture: 'x64',
				},
			},
		],
	});
}

export default {
	'BioSilico.IdeaMapper': ideaMapper('IdeaMapper', 'ideamapper'),
	'BioSilico.IdeaMapper.HigherEd': ideaMapper('IdeaMapperHigherEd', 'ideamapperhighered'),
	'BioSilico.IdeaMapper.K12': ideaMapper('IdeaMapperK12', 'ideamapperk12'),
	'BioSilico.IdeaMapper.Pro': ideaMapper('IdeaMapperPro', 'ideamapperpro'),
};
