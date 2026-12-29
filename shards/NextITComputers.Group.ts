function nextITComputers(page: string, name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.cyberland.ro/${page}`,
			regex: new RegExp(
				String.raw`href="\/${name}\.exe"[\s\S]*?Latest version:\D*(?<version>\d+(?:\.\d+)+)`,
				'i',
			),
		},
		urls: [`https://www.cyberland.ro/${name}.exe`],
	});
}

export default {
	'NextITComputers.CyberProt': nextITComputers('cyber-prot', 'CPSetup'),
	'NextITComputers.StasherX': nextITComputers('stasherx', 'SSetup'),
};
