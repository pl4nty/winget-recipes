function passwordDepot(page: string, name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.password-depot.de/download/${page}.info`,
			regex: new RegExp(
				String.raw`edition="${name}"[^>]*\snumber="(?<version>\d+(?:\.\d+)+)"[^>]*\ssetupfile="(?<file>[^"]+\.exe)"`,
				'i',
			),
		},
		urls: [
			{
				url: 'https://www.password-depot.de/download/{captures.file}',
				overrides: {
					Architecture: 'x64',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.password-depot.de/en/resources/whats-new.htm',
		},
	});
}

export default {
	'AceBIT.PasswordDepot.18': passwordDepot('pdepot18', 'STANDARD'),
	'AceBIT.PasswordDepot.18.Corporate': passwordDepot('pdepot18', 'CORPORATE'),
	'AceBIT.PasswordDepot.19': passwordDepot('pdepot19', 'STANDARD'),
	'AceBIT.PasswordDepot.19.Corporate': passwordDepot('pdepot19', 'CORPORATE'),
};
