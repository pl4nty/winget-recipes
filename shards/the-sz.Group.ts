function theSz(page: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://the-sz.com/products/${page}/`,
			regex: new RegExp(
				String.raw`Product: '${page}', Link[^>]*title="Version (\d+(?:\.\d+)+) &middot;`,
				'i',
			),
		},
		urls: [`https://the-sz.com/products/${page}/history/{version}/${file}.zip`],
		releaseNotes: {
			releaseNotesUrl: `https://the-sz.com/common/history.php?product=${page}`,
		},
	});
}

function theSzPageMatch(page: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://the-sz.com/products/${page}/`,
			regex: /class="download-link"[^>]*title="Version (?<version>\d+(?:\.\d+)+) &middot;/i,
		},
		urls: [`https://the-sz.com/products/${page}/history/{version}/${file}.zip`],
		releaseNotes: {
			releaseNotesUrl: `https://the-sz.com/common/history.php?product=${page}`,
		},
	});
}

function theSzPageMatch2(page: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://the-sz.com/products/${page}/`,
			regex: new RegExp(
				String.raw`Product: '${page}', Link[^>]*title="Version (\d+\.\d+) &middot;`,
				'i',
			),
		},
		urls: [`https://the-sz.com/common/get.php?product=${page}&version={version}`],
		releaseNotes: {
			releaseNotesUrl: `https://the-sz.com/common/history.php?product=${page}`,
		},
	});
}

function theSzPageMatch3(page: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://the-sz.com/products/${page}/`,
			regex: /title="Version (\d+\.\d+) &middot;/i,
		},
		urls: [`https://the-sz.com/products/${page}/history/{version}/${file}.zip`],
		releaseNotes: {
			releaseNotesUrl: `https://the-sz.com/common/history.php?product=${page}`,
		},
	});
}

export default {
	'the-sz.Auburn': theSz('auburn', 'AuburnSetup'),
	'the-sz.Banks': theSz('banks', 'Banks'),
	'the-sz.Bear': theSz('bear', 'Bear'),
	'the-sz.Bennett': theSz('bennett', 'Bennett'),
	'the-sz.Bisbee': theSz('bisbee', 'Bisbee'),
	'the-sz.Carroll': theSz('carroll', 'Carroll'),
	'the-sz.CDInfo': theSzPageMatch2('cdinfo'),
	'the-sz.Compton': theSz('compton', 'Compton'),
	'the-sz.Conroe': theSz('conroe', 'ConroeSetup'),
	'the-sz.CPUGrabEx': theSz('cpugrabex', 'CPUGrabEx'),
	'the-sz.Deansbury': theSzPageMatch('deansbury', 'Deansbury'),
	'the-sz.Doro': theSzPageMatch2('doro'),
	'the-sz.Eastport': theSzPageMatch2('eastport'),
	'the-sz.FlashBuilder': theSz('flash', 'FlashBuilderSetup'),
	'the-sz.Grand': theSz('grand', 'Grand'),
	'the-sz.Hayman': theSz('hayman', 'Hayman'),
	'the-sz.Homedale': theSzPageMatch2('homedale'),
	'the-sz.Howard': theSzPageMatch2('howard'),
	'the-sz.Malden': theSz('malden', 'Malden'),
	'the-sz.Nassau': theSzPageMatch3('nassau', 'Nassau'),
	'the-sz.NetChat': theSz('netchat', 'NetChat'),
	'the-sz.Newfield': theSz('newfield', 'NewfieldSetup'),
	'the-sz.Norwood': theSz('norwood', 'Norwood'),
	'the-sz.Palos': theSzPageMatch3('palos', 'Palos'),
	'the-sz.Parkdale': theSz('parkdale', 'Parkdale'),
	'the-sz.PortScan': theSzPageMatch3('portscan', 'PortScan'),
	'the-sz.PreyHelper': theSz('pr3y', 'Pr3y'),
	'the-sz.Quartz': theSz('quartz', 'Quartz'),
	'the-sz.Redwood': theSzPageMatch3('redwood', 'Redwood'),
	'the-sz.Rimhill': theSzPageMatch('rimhillex', 'RimhillEx'),
	'the-sz.Royal': theSzPageMatch('royal', 'Royal'),
	'the-sz.Seaside': theSzPageMatch('seaside', 'SeasideSetup'),
	'the-sz.Sherwood': theSzPageMatch('sherwood', 'Sherwood'),
	'the-sz.SkypeFocusFix': theSzPageMatch('skypefocusfix', 'SkypeFocusFixSetup'),
	'the-sz.Spencer': theSzPageMatch('spencer', 'Spencer'),
	'the-sz.SpyEx': theSzPageMatch('spyex', 'SpyEx'),
	'the-sz.Temple': theSz('temple', 'Temple'),
	'the-sz.Trion': theSz('trion', 'Trion'),
	'the-sz.Westwood': theSzPageMatch('westwood', 'WestwoodSetup'),
	'the-sz.Yale': theSzPageMatch('yale', 'Yale'),
	'the-sz.York': theSzPageMatch('york', 'York'),
};
